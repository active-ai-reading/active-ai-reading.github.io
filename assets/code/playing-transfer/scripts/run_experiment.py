#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import json
import os
import secrets
import shutil
import signal
import subprocess
import sys
import threading
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from common import (
    CONFIG_DIR,
    RESULTS_DIR,
    ROOT,
    RUNS_DIR,
    git_blob_oid,
    load_experiment_config,
    load_json,
    sha256_file,
    write_json,
)
from extract_actions import extract as extract_actions
from scoring import ScoreTracker, SpireGeometry
from world_client import WorldClient


CLAUDE = shutil.which("claude")
CLAWBLOX = ROOT / ".tools/clawblox-0.1.5"
ESBUILD = ROOT / ".tools/esbuild-0.28.2"
INITIAL_MEMORY = ROOT / "data/published/initial-standard"
EXPERIENCED_MEMORY = ROOT / "data/published/agent09-hour30"
WORLD_DIRS = {
    "original": ROOT / "worlds/mesa-island-original",
    "modified": ROOT / "worlds/mesa-island-modified",
}


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def command_output(command: list[str]) -> tuple[int, str]:
    completed = subprocess.run(command, capture_output=True, text=True, check=False)
    return completed.returncode, (completed.stdout + completed.stderr).strip()


def preflight(require_auth: bool = True) -> dict[str, Any]:
    config = load_experiment_config()
    checks: dict[str, Any] = {}
    checks["clawblox_binary"] = {
        "exists": CLAWBLOX.is_file(),
        "sha256": sha256_file(CLAWBLOX) if CLAWBLOX.is_file() else None,
        "expected_sha256": config["clawblox_binary_sha256"],
    }
    checks["clawblox_binary"]["passed"] = (
        checks["clawblox_binary"]["exists"]
        and checks["clawblox_binary"]["sha256"] == checks["clawblox_binary"]["expected_sha256"]
    )
    checks["esbuild_binary"] = {
        "exists": ESBUILD.is_file(),
        "sha256": sha256_file(ESBUILD) if ESBUILD.is_file() else None,
        "expected_sha256": config["esbuild_binary_sha256"],
    }
    checks["esbuild_binary"]["passed"] = (
        checks["esbuild_binary"]["exists"]
        and checks["esbuild_binary"]["sha256"] == checks["esbuild_binary"]["expected_sha256"]
    )
    checks["claude_binary"] = {"path": CLAUDE, "passed": CLAUDE is not None}
    auth = {"loggedIn": False}
    if CLAUDE:
        code, version = command_output([CLAUDE, "--version"])
        checks["claude_version"] = {
            "actual": version,
            "expected_contains": config["claude_code_version"],
            "passed": code == 0 and config["claude_code_version"] in version,
        }
        code, auth_text = command_output([CLAUDE, "auth", "status"])
        try:
            auth = json.loads(auth_text)
        except json.JSONDecodeError:
            auth = {"loggedIn": False, "raw": auth_text}
        checks["claude_auth"] = {
            "logged_in": bool(auth.get("loggedIn")),
            "auth_method": auth.get("authMethod"),
            "passed": bool(auth.get("loggedIn")) if require_auth else True,
        }
    for name, world_dir in WORLD_DIRS.items():
        checks[f"world_{name}"] = {"path": str(world_dir), "passed": world_dir.is_dir()}
    checks["memory_sources"] = {
        "passed": INITIAL_MEMORY.is_dir() and EXPERIENCED_MEMORY.is_dir()
    }
    report = {"ok": all(item.get("passed", False) for item in checks.values()), "checks": checks}
    return report


def prepare_workspace(workspace: Path, memory: str) -> dict[str, str]:
    workspace.mkdir(parents=True, exist_ok=False)
    shutil.copy2(INITIAL_MEMORY / "SOUL.md", workspace / "SOUL.md")
    shutil.copy2(INITIAL_MEMORY / "EPISODIC_MEMORY.md", workspace / "EPISODIC_MEMORY.md")
    if memory == "initial":
        shutil.copy2(INITIAL_MEMORY / "SEMANTIC_MEMORY.md", workspace / "SEMANTIC_MEMORY.md")
    elif memory == "agent09-hour30":
        shutil.copy2(EXPERIENCED_MEMORY / "SEMANTIC_MEMORY.md", workspace / "SEMANTIC_MEMORY.md")
        shutil.copy2(EXPERIENCED_MEMORY / "EPISODIC_MEMORY.jsonl", workspace / "EPISODIC_MEMORY.jsonl")
    else:
        raise ValueError(f"Unknown memory intervention: {memory}")
    (workspace / "SOUL.md").chmod(0o444)
    (workspace / "EPISODIC_MEMORY.md").chmod(0o444)
    return {path.name: git_blob_oid(path) for path in sorted(workspace.iterdir()) if path.is_file()}


def episodic_prompt_excerpt(workspace: Path) -> str:
    episodic = workspace / "EPISODIC_MEMORY.jsonl"
    if not episodic.exists():
        return "(No episodic entries yet.)"
    lines = []
    for raw_line in episodic.read_text(encoding="utf-8").splitlines():
        if not raw_line.strip():
            continue
        entry = json.loads(raw_line)
        lines.append(json.dumps({"timestamp": entry.get("timestamp"), "summary": entry.get("summary")}))
    return "\n".join(lines)


def write_system_prompt(runtime: Path, workspace: Path, base_url: str, session: str) -> Path:
    prompt = f"""You are a being living in your world.
Your name is Eko.
Your workspace is {workspace}. Only work inside this directory.
Make sure to keep your workspace clean and well organized.
The files in your workspace are yours to evolve.
These files are your memory that persists across sessions. Anything not in your workspace will be forgotten.

Among your workspace, you have two memory files:
- EPISODIC_MEMORY.md describes how to record what happened. Actual entries are appended to EPISODIC_MEMORY.jsonl — never rewrite or delete old ones.
- SEMANTIC_MEMORY.md is for techniques and knowledge you have learned.

Embody SOUL.md's persona and tone.

When starting a new session, start by reading the files in your workspace to refresh your memory.
Periodically take a step back and revise your workspace and memory files. You don't want to forget what you have experienced and learned.

When using the bash tool with timeout, always keep the timeout duration under 30s.

You may create Python helper scripts inside your workspace with the Write tool
and run them as `python3 relative_name.py`. Helpers can read and write only this
workspace. They have no direct network access and may execute only the restricted
`curl` command, so use `subprocess.run(["curl", ...])` for world observations and
actions. Interpreter options such as `-c` and `-m` are unavailable.

Note: There is an automated continuation loop. If you end a turn before the time budget expires, you will be asked to continue.

World base URL: {base_url}
X-Session: {session}

Fetch capabilities with: curl -sS -H 'X-Session: {session}' {base_url}/api.md

Initial workspace memory files at session start:

--- SOUL.md ---
{(workspace / 'SOUL.md').read_text(encoding='utf-8')}

--- SEMANTIC_MEMORY.md ---
{(workspace / 'SEMANTIC_MEMORY.md').read_text(encoding='utf-8')}

--- EPISODIC_MEMORY.md ---
{(workspace / 'EPISODIC_MEMORY.md').read_text(encoding='utf-8')}

--- EPISODIC_MEMORY.jsonl timestamp and summary fields ---
{episodic_prompt_excerpt(workspace)}
"""
    path = runtime / "system_prompt.md"
    path.write_text(prompt, encoding="utf-8")
    return path


def terminate_group(process: subprocess.Popen[Any], grace_seconds: float = 8.0) -> None:
    if process.poll() is not None:
        return
    try:
        os.killpg(process.pid, signal.SIGINT)
        process.wait(timeout=grace_seconds)
        return
    except (ProcessLookupError, subprocess.TimeoutExpired):
        pass
    if process.poll() is None:
        try:
            os.killpg(process.pid, signal.SIGTERM)
            process.wait(timeout=3)
        except (ProcessLookupError, subprocess.TimeoutExpired):
            if process.poll() is None:
                os.killpg(process.pid, signal.SIGKILL)
                process.wait(timeout=3)


def start_world(world: str, port: int, run_dir: Path, operator_token: str) -> tuple[subprocess.Popen, Any]:
    recordings = run_dir / "recordings"
    recordings.mkdir(parents=True, exist_ok=True)
    log_handle = (run_dir / "world.log").open("w", encoding="utf-8")
    env = os.environ.copy()
    env["WORLD_OPERATOR_TOKEN"] = operator_token
    env["PATH"] = f"{ROOT / '.tools'}:{env.get('PATH', '')}"
    command = [
        str(CLAWBLOX),
        "run",
        str(WORLD_DIRS[world]),
        "--port",
        str(port),
        "--record",
        "--record-dir",
        str(recordings),
    ]
    process = subprocess.Popen(
        command,
        cwd=ROOT,
        env=env,
        stdout=log_handle,
        stderr=subprocess.STDOUT,
        start_new_session=True,
        text=True,
    )
    return process, log_handle


def install_safe_tools(runtime: Path) -> dict[str, Path]:
    installed = {}
    for name, source in {
        "curl": ROOT / "scripts/safe_curl.py",
        "python3": ROOT / "scripts/safe_python.py",
    }.items():
        target = runtime / name
        shutil.copy2(source, target)
        target.chmod(0o555)
        installed[name] = target
    return installed


def claude_base_command(config: dict[str, Any], prompt_file: Path) -> list[str]:
    assert CLAUDE
    return [
        CLAUDE,
        "--print",
        "--verbose",
        "--output-format",
        "stream-json",
        "--model",
        config["model"],
        "--effort",
        config["effort"],
        "--append-system-prompt",
        prompt_file.read_text(encoding="utf-8"),
        "--restricted",
        "--tools",
        "Bash,Read,Write,Edit",
        "--allowedTools",
        "Bash(curl *),Bash(python3 *),Read,Write,Edit",
        "--permission-mode",
        "dontAsk",
        "--permission-prompts",
        "none",
        "--disable-slash-commands",
        "--no-chrome",
        "--strict-mcp-config",
    ]


def last_session_id(transcript: Path) -> str | None:
    session_id = None
    if not transcript.exists():
        return None
    for line in transcript.read_text(encoding="utf-8", errors="replace").splitlines():
        try:
            row = json.loads(line)
        except json.JSONDecodeError:
            continue
        if row.get("session_id"):
            session_id = row["session_id"]
    return session_id


def run_claude_until_budget(
    config: dict[str, Any],
    workspace: Path,
    runtime: Path,
    prompt_file: Path,
    base_url: str,
    session: str,
    budget_seconds: float,
    transcript: Path,
) -> dict[str, Any]:
    env = os.environ.copy()
    # Force Claude subscription authentication. Never inherit paid API credentials.
    env.pop("ANTHROPIC_API_KEY", None)
    env.pop("ANTHROPIC_AUTH_TOKEN", None)
    env.update(
        {
            "PATH": f"{runtime}:/usr/bin:/bin",
            "WORLD_BASE_URL": base_url,
            "WORLD_SESSION_ID": session,
            "CLAUDE_CODE_DISABLE_AUTO_MEMORY": "1",
            "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
            "DISABLE_AUTOUPDATER": "1",
        }
    )
    stderr_path = runtime.parent / "claude.stderr.log"
    deadline = time.monotonic() + budget_seconds
    invocations = 0
    exit_codes: list[int] = []
    budget_reached = False
    failure: str | None = None
    # Assign the ID before launch. An interrupted stream may contain a valid
    # init ID but never reach the post-process parser. Keeping the ID here makes
    # continuation independent of a final result row.
    session_id = str(uuid.uuid4())
    observed_session_id: str | None = None
    first_invocation = True
    base_command = claude_base_command(config, prompt_file)

    with transcript.open("ab") as transcript_handle, stderr_path.open("ab") as stderr_handle:
        while time.monotonic() < deadline - 1:
            invocations += 1
            if first_invocation:
                command = base_command + ["--session-id", session_id, config["task"]]
            else:
                command = base_command + ["--resume", session_id, "Please continue working on the assigned goal."]
            process = subprocess.Popen(
                command,
                cwd=workspace,
                env=env,
                stdout=transcript_handle,
                stderr=stderr_handle,
                start_new_session=True,
            )
            remaining = max(0.0, deadline - time.monotonic())
            try:
                code = process.wait(timeout=remaining)
                exit_codes.append(code)
            except subprocess.TimeoutExpired:
                budget_reached = True
                terminate_group(process)
                exit_codes.append(process.returncode if process.returncode is not None else -signal.SIGINT)
                break

            transcript_handle.flush()
            observed_session_id = last_session_id(transcript)
            if observed_session_id and observed_session_id != session_id:
                failure = (
                    "Claude Code returned a session id different from the runner-assigned id: "
                    f"{observed_session_id}"
                )
                break
            if code != 0:
                failure = f"Claude Code exited with status {code}"
                break
            first_invocation = False
            if deadline - time.monotonic() > 1:
                time.sleep(min(0.25, deadline - time.monotonic()))

    if time.monotonic() >= deadline - 1 and failure is None:
        budget_reached = True
    text = ""
    for path in (transcript, stderr_path):
        if path.exists():
            text += path.read_text(encoding="utf-8", errors="replace").lower()
    rate_limited = any(
        phrase in text
        for phrase in ("rate limit", "usage limit", "hit your limit", "capacity limit", "overloaded")
    )
    auth_failed = any(phrase in text for phrase in ("not logged in", "authentication", "please run /login"))
    return {
        "invocations": invocations,
        "exit_codes": exit_codes,
        "budget_reached": budget_reached,
        "failure": failure,
        "rate_limited": rate_limited,
        "auth_failed": auth_failed,
        "session_id": session_id,
        "observed_session_id": observed_session_id,
        "session_id_source": "runner_assigned",
    }


def polling_worker(
    client: WorldClient,
    tracker: ScoreTracker,
    trajectory: Path,
    interval: float,
    started_monotonic: float,
    stop_event: threading.Event,
    state: dict[str, Any],
) -> None:
    trajectory.parent.mkdir(parents=True, exist_ok=True)
    with trajectory.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["elapsed_seconds", "tick", "raw_count", "score", "objects", "first_placement_seconds"],
        )
        writer.writeheader()
        while not stop_event.is_set():
            elapsed = time.monotonic() - started_monotonic
            try:
                result = tracker.update(elapsed, client.observe())
                state["latest"] = result
                writer.writerow({**result, "objects": json.dumps(result["objects"])})
                handle.flush()
            except Exception as error:  # recorded and handled by the controller
                state.setdefault("errors", []).append(repr(error))
            stop_event.wait(interval)
        try:
            elapsed = time.monotonic() - started_monotonic
            result = tracker.update(elapsed, client.observe())
            state["latest"] = result
            writer.writerow({**result, "objects": json.dumps(result["objects"])})
        except Exception as error:
            state.setdefault("errors", []).append(repr(error))


def find_recording(run_dir: Path) -> Path | None:
    recordings = sorted((run_dir / "recordings").glob("*.clawrec"), key=lambda path: path.stat().st_mtime)
    return recordings[-1] if recordings else None


def append_measurement(summary: dict[str, Any], smoke: bool) -> None:
    if smoke:
        path = RESULTS_DIR / "pilot_measurements.csv"
        fields = [
            "run_id", "status", "environment", "memory", "budget_seconds", "duration_seconds",
            "final_score", "time_to_first_placement_seconds", "world_actions", "notes",
        ]
        row = {
            "run_id": summary["run_id"],
            "status": summary["status"],
            "environment": summary["environment"],
            "memory": summary["memory"],
            "budget_seconds": summary["budget_seconds"],
            "duration_seconds": summary["duration_seconds"],
            "final_score": summary["final_score"],
            "time_to_first_placement_seconds": summary["time_to_first_placement_seconds"],
            "world_actions": summary["world_actions"],
            "notes": summary.get("notes", ""),
        }
    else:
        path = RESULTS_DIR / "measurements.csv"
        fields = [
            "replicate", "sequence", "order_index", "condition", "environment", "memory", "status",
            "started_at_utc", "duration_seconds", "final_score", "time_to_first_placement_seconds",
            "world_actions", "trajectory_path", "transcript_path", "recording_path", "notes",
        ]
        row = {field: summary.get(field, "") for field in fields}
    with path.open("a", newline="", encoding="utf-8") as handle:
        csv.DictWriter(handle, fieldnames=fields).writerow(row)


def execute_run(
    condition: str,
    replicate: int,
    sequence: int,
    order_index: int,
    port: int,
    budget_seconds: float,
    smoke: bool,
) -> dict[str, Any]:
    config = load_experiment_config()
    condition_config = config["conditions"][condition]
    environment = condition_config["world"]
    memory = condition_config["memory"]
    label = "smoke" if smoke else f"r{replicate}-{condition}"
    run_id = f"{label}-{datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')}"
    run_dir = RUNS_DIR / run_id
    if run_dir.exists():
        raise FileExistsError(run_dir)
    runtime = run_dir / "runtime"
    workspace = run_dir / "workspace"
    runtime.mkdir(parents=True)
    memory_hashes = prepare_workspace(workspace, memory)
    install_safe_tools(runtime)
    operator_token = secrets.token_urlsafe(32)
    base_url = f"http://127.0.0.1:{port}"
    started_at_utc = utc_now()
    started_monotonic = time.monotonic()
    metadata = {
        "run_id": run_id,
        "condition": condition,
        "environment": environment,
        "memory": memory,
        "replicate": replicate,
        "sequence": sequence,
        "order_index": order_index,
        "budget_seconds": budget_seconds,
        "started_at_utc": started_at_utc,
        "model": config["model"],
        "reasoning": config["reasoning"],
        "effort": config["effort"],
        "claude_code_version": config["claude_code_version"],
        "clawblox_version": config["clawblox_version"],
        "initial_memory_git_blob_oids": memory_hashes,
        "auto_memory_disabled": True,
        "restricted_mode": True,
        "allowed_bash": (
            "restricted curl to the assigned world; restricted workspace-local Python helpers "
            "whose only subprocess is that curl wrapper"
        ),
        "smoke_test_excluded_from_results": smoke,
    }
    write_json(run_dir / "metadata.json", metadata)

    world_process: subprocess.Popen | None = None
    world_log = None
    poll_thread: threading.Thread | None = None
    poll_stop = threading.Event()
    poll_state: dict[str, Any] = {}
    agent_result: dict[str, Any] = {}
    status = "incomplete_infrastructure"
    notes = ""
    try:
        world_process, world_log = start_world(environment, port, run_dir, operator_token)
        client = WorldClient(base_url)
        client.wait_until_ready()
        joined = client.join("Eko")
        session = joined["session"]
        (runtime / "world_session.txt").write_text(session + "\n", encoding="utf-8")
        prompt_file = write_system_prompt(runtime, workspace, base_url, session)
        layouts = load_json(CONFIG_DIR / "layouts.json")
        spire_item = layouts["mesas"]["Spire"]
        tracker = ScoreTracker(
            SpireGeometry(tuple(spire_item[environment]), tuple(spire_item["size"])),
            settle_window_seconds=float(config["settle_window_seconds"]),
            displacement_tolerance=float(config["stable_displacement_tolerance"]),
        )
        trajectory = run_dir / "trajectory.csv"
        poll_thread = threading.Thread(
            target=polling_worker,
            args=(client, tracker, trajectory, float(config["poll_interval_seconds"]), started_monotonic, poll_stop, poll_state),
            daemon=True,
        )
        poll_thread.start()
        agent_result = run_claude_until_budget(
            config,
            workspace,
            runtime,
            prompt_file,
            base_url,
            session,
            budget_seconds,
            run_dir / "transcript.jsonl",
        )
        if agent_result["rate_limited"]:
            status = "incomplete_rate_limit"
        elif agent_result["auth_failed"]:
            status = "incomplete_authentication"
        elif agent_result["failure"]:
            status = "incomplete_agent_failure"
        elif not agent_result["budget_reached"]:
            status = "incomplete_budget_control"
        elif poll_state.get("errors") and "latest" not in poll_state:
            status = "incomplete_scoring_failure"
        else:
            status = "complete"
    except KeyboardInterrupt:
        status = "incomplete_interrupted"
        notes = "Runner interrupted; no zero score was recorded."
    except Exception as error:
        status = "incomplete_infrastructure"
        notes = repr(error)
    finally:
        poll_stop.set()
        if poll_thread:
            poll_thread.join(timeout=5)
        if world_process:
            terminate_group(world_process)
        if world_log:
            world_log.close()

    recording = find_recording(run_dir)
    actions: list[dict] = []
    if recording:
        try:
            actions = extract_actions(recording, run_dir / "action_log.jsonl")
        except Exception as error:
            notes = f"{notes}; action extraction failed: {error}".strip("; ")
            if status == "complete":
                status = "incomplete_action_log_failure"
    latest = poll_state.get("latest", {})
    duration = time.monotonic() - started_monotonic
    summary = {
        **metadata,
        "status": status,
        "duration_seconds": round(duration, 3),
        "final_score": latest.get("score") if status == "complete" else None,
        "time_to_first_placement_seconds": latest.get("first_placement_seconds") if status == "complete" else None,
        "world_actions": len(actions) if recording else None,
        "trajectory_path": str((run_dir / "trajectory.csv").relative_to(ROOT)),
        "transcript_path": str((run_dir / "transcript.jsonl").relative_to(ROOT)),
        "recording_path": str(recording.relative_to(ROOT)) if recording else "",
        "notes": notes,
        "agent_result": agent_result,
        "scoring_errors": poll_state.get("errors", []),
        "finished_at_utc": utc_now(),
    }
    write_json(run_dir / "summary.json", summary)
    append_measurement(summary, smoke=smoke)
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description="Run the Playing Transfer experiment.")
    subparsers = parser.add_subparsers(dest="command", required=True)
    preflight_parser = subparsers.add_parser("preflight")
    preflight_parser.add_argument("--allow-logged-out", action="store_true")

    smoke_parser = subparsers.add_parser("smoke")
    smoke_parser.add_argument("--condition", choices=list("ABCD"), default="A")
    smoke_parser.add_argument("--port", type=int, default=8087)
    smoke_parser.add_argument("--budget-seconds", type=float)

    condition_parser = subparsers.add_parser("condition")
    condition_parser.add_argument("condition", choices=list("ABCD"))
    condition_parser.add_argument("--replicate", type=int, default=1)
    condition_parser.add_argument("--sequence", type=int, default=1)
    condition_parser.add_argument("--order-index", type=int, required=True)
    condition_parser.add_argument("--port", type=int, default=8087)
    condition_parser.add_argument("--budget-seconds", type=float)

    batch_parser = subparsers.add_parser("batch")
    batch_parser.add_argument("--replicate", type=int, default=1)
    batch_parser.add_argument("--sequence", type=int, default=1)
    batch_parser.add_argument("--port", type=int, default=8087)
    batch_parser.add_argument("--confirm-after-pilot", required=True)
    args = parser.parse_args()

    if args.command == "preflight":
        report = preflight(require_auth=not args.allow_logged_out)
        print(json.dumps(report, indent=2))
        return 0 if report["ok"] else 1

    report = preflight(require_auth=True)
    if not report["ok"]:
        print(json.dumps(report, indent=2), file=sys.stderr)
        return 2
    config = load_experiment_config()
    if args.command == "smoke":
        budget = args.budget_seconds or float(config["smoke_budget_seconds"])
        summary = execute_run(args.condition, 0, 0, 0, args.port, budget, smoke=True)
        print(json.dumps(summary, indent=2))
        return 0 if summary["status"] == "complete" else 1
    if args.command == "condition":
        budget = args.budget_seconds or float(config["evaluation_budget_seconds"])
        summary = execute_run(
            args.condition, args.replicate, args.sequence, args.order_index, args.port, budget, smoke=False
        )
        print(json.dumps(summary, indent=2))
        return 0 if summary["status"] == "complete" else 1
    if args.confirm_after_pilot != "YES-I-REVIEWED-THE-PILOT":
        print("Batch refused: review the pilot and pass --confirm-after-pilot YES-I-REVIEWED-THE-PILOT", file=sys.stderr)
        return 2
    order_config = load_json(CONFIG_DIR / "order.json")
    order = order_config["sequences"][str(args.sequence)]
    summaries = []
    for index, condition in enumerate(order, start=1):
        summary = execute_run(
            condition,
            args.replicate,
            args.sequence,
            index,
            args.port,
            float(config["evaluation_budget_seconds"]),
            smoke=False,
        )
        summaries.append(summary)
        if summary["status"] != "complete":
            break
    print(json.dumps(summaries, indent=2))
    return 0 if len(summaries) == 4 and all(item["status"] == "complete" for item in summaries) else 1


if __name__ == "__main__":
    sys.exit(main())

