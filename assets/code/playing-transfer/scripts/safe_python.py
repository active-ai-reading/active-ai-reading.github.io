#!/usr/bin/python3
"""Run one workspace-local Python helper under a narrow capability policy.

The evaluated agent may use Python to organize observations and issue repeated
world actions, but the helper must not become a route to project sources, other
runs, arbitrary processes, or the network. A helper can read and write only
inside its current workspace. Its only permitted child process is the sibling
``curl`` wrapper, which independently restricts HTTP to the assigned world's
documented agent endpoints.
"""
from __future__ import annotations

import os
import runpy
import sys
import sysconfig
from pathlib import Path
from typing import Any


def fail(message: str, code: int = 2) -> int:
    print(f"python3: {message}", file=sys.stderr)
    return code


def is_within(path: Path, root: Path) -> bool:
    return path == root or root in path.parents


def resolved_path(value: Any, cwd: Path) -> Path:
    if isinstance(value, int):
        raise PermissionError("opening inherited file descriptors is disabled")
    candidate = Path(os.fsdecode(value))
    if not candidate.is_absolute():
        candidate = cwd / candidate
    return candidate.resolve(strict=False)


def main(argv: list[str]) -> int:
    if not argv:
        return fail("supply a relative workspace .py file")
    if argv[0].startswith("-"):
        return fail("interpreter options, -c, and -m are disabled")

    workspace = Path.cwd().resolve()
    runtime = Path(__file__).resolve().parent
    script_arg = Path(argv[0])
    if script_arg.is_absolute() or ".." in script_arg.parts or script_arg.suffix != ".py":
        return fail("the script must be a relative .py file inside the workspace")
    script = (workspace / script_arg).resolve(strict=True)
    if not is_within(script, workspace) or not script.is_file():
        return fail("the script escaped the workspace or is not a file")

    library_roots = []
    for key in ("stdlib", "platstdlib"):
        value = sysconfig.get_paths().get(key)
        if value:
            root = Path(value).resolve(strict=False)
            if root not in library_roots:
                library_roots.append(root)

    allowed_curl = (runtime / "curl").resolve(strict=True)
    original_world_url = os.environ.get("WORLD_BASE_URL", "")
    original_session = os.environ.get("WORLD_SESSION_ID", "")
    safe_environment = {
        "PATH": str(runtime),
        "PYTHONDONTWRITEBYTECODE": "1",
        "PYTHONNOUSERSITE": "1",
        "WORLD_BASE_URL": original_world_url,
        "WORLD_SESSION_ID": original_session,
        "LANG": "C.UTF-8",
    }
    os.environ.clear()
    os.environ.update(safe_environment)
    sys.dont_write_bytecode = True

    def workspace_path(value: Any) -> Path:
        path = resolved_path(value, Path.cwd().resolve())
        if not is_within(path, workspace):
            raise PermissionError(f"path outside the assigned workspace is disabled: {path}")
        return path

    def audit(event: str, args: tuple[Any, ...]) -> None:
        if event == "open":
            # subprocess.PIPE and Python's I/O wrappers reopen descriptors that
            # were created inside this helper process. Claude Code closes
            # unrelated descriptors before launching Bash.
            if isinstance(args[0], int):
                return
            path = resolved_path(args[0], Path.cwd().resolve())
            mode = args[1] if len(args) > 1 else "r"
            flags = args[2] if len(args) > 2 else 0
            write_requested = isinstance(mode, str) and any(char in mode for char in "wax+")
            if isinstance(flags, int):
                write_requested = write_requested or bool(
                    flags & (os.O_WRONLY | os.O_RDWR | os.O_CREAT | os.O_TRUNC | os.O_APPEND)
                )
            if is_within(path, workspace):
                return
            if not write_requested and any(is_within(path, root) for root in library_roots):
                return
            raise PermissionError(f"file access outside the assigned workspace is disabled: {path}")

        if event in {
            "os.remove", "os.rmdir", "os.mkdir", "os.chmod", "os.chown",
            "os.truncate", "os.utime",
        }:
            workspace_path(args[0])
            return
        if event in {"os.rename", "os.replace", "os.link"}:
            workspace_path(args[0])
            workspace_path(args[1])
            return
        if event == "os.symlink":
            raise PermissionError("creating symbolic links is disabled")
        if event == "os.chdir":
            workspace_path(args[0])
            return
        if event in {"os.listdir", "os.scandir"} and args:
            path = resolved_path(args[0], Path.cwd().resolve())
            if is_within(path, workspace) or any(is_within(path, root) for root in library_roots):
                return
            raise PermissionError(f"directory access outside the assigned workspace is disabled: {path}")
            return

        if event == "subprocess.Popen":
            executable = os.fsdecode(args[0])
            command = args[1]
            cwd = args[2] if len(args) > 2 else None
            child_env = args[3] if len(args) > 3 else None
            command0 = os.fsdecode(command[0]) if isinstance(command, (list, tuple)) and command else ""
            permitted_names = {"curl", str(allowed_curl)}
            if executable not in permitted_names or command0 not in permitted_names:
                raise PermissionError("helper scripts may execute only the restricted curl wrapper")
            if cwd is not None:
                workspace_path(cwd)
            if child_env is not None and dict(child_env) != os.environ:
                raise PermissionError("overriding the child environment is disabled")
            return

        if event.startswith(("os.exec", "os.spawn", "os.posix_spawn")) or event in {
            "os.system", "os.fork", "os.forkpty", "os.kill", "pty.spawn",
        }:
            raise PermissionError("process control is disabled")
        if event.startswith("socket.") and event not in {"socket.__new__"}:
            raise PermissionError("direct network access is disabled; call the restricted curl wrapper")
        if event.startswith("ctypes."):
            raise PermissionError("native library loading is disabled")
        if event == "import" and args:
            top_level = str(args[0]).split(".", 1)[0]
            if top_level in {"ctypes", "cffi"}:
                raise PermissionError(f"importing {top_level!r} is disabled")

    sys.addaudithook(audit)
    sys.argv = [str(script_arg), *argv[1:]]
    try:
        runpy.run_path(str(script), run_name="__main__")
    except SystemExit as error:
        if error.code is None:
            return 0
        if isinstance(error.code, int):
            return error.code
        print(error.code, file=sys.stderr)
        return 1
    except PermissionError as error:
        return fail(f"restricted helper blocked: {error}", 13)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
