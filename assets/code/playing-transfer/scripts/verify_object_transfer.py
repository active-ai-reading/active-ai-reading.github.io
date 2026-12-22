#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import math
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from common import ROOT, RUNS_DIR, write_json
from mechanical_smoke import entity_map, finish_run, launch
from scoring import ScoreTracker, SpireGeometry
from world_client import WorldClient


TRANSFORM_CHAIN_X = lambda x: -x - 3


def action_result(observation: dict[str, Any]) -> str:
    return str(observation.get("player", {}).get("attributes", {}).get("LastActionResult", ""))


def move(client: WorldClient, target: list[float], wait: float = 1.0) -> dict[str, Any]:
    current = client.observe()["player"]["position"]
    horizontal_distance = math.hypot(float(target[0]) - float(current[0]), float(target[2]) - float(current[2]))
    client.input("MoveTo", {"position": target})
    time.sleep(max(wait, horizontal_distance / 13.0 + 0.5))
    return client.observe()


def jump_move(
    client: WorldClient,
    target: list[float],
    expected_y: float,
    pause: float,
    attempts: int = 3,
) -> dict[str, Any]:
    observation: dict[str, Any] = {}
    for attempt in range(attempts):
        client.input("Jump")
        time.sleep(pause + attempt * 0.04)
        client.input("MoveTo", {"position": target})
        time.sleep(1.0)
        previous_y: float | None = None
        for _ in range(7):
            observation = client.observe()
            position = observation["player"]["position"]
            horizontal_error = math.hypot(float(position[0]) - target[0], float(position[2]) - target[2])
            current_y = float(position[1])
            vertically_stable = previous_y is not None and abs(current_y - previous_y) <= 0.15
            if horizontal_error <= 1.5 and current_y >= expected_y - 0.6 and vertically_stable:
                return observation
            previous_y = current_y
            time.sleep(0.25)
    raise RuntimeError(
        f"Failed jump to {target}; final position={observation.get('player', {}).get('position')}"
    )


def pick_up_named(client: WorldClient, name: str, stand: list[float]) -> dict[str, Any]:
    current_observation = move(client, stand, wait=1.3)
    entity = entity_map(client.observe())[name]
    observation = client.input("Pickup", {"position": entity["position"]})
    time.sleep(0.35)
    if action_result(observation) != "PickupSuccess":
        raise RuntimeError(
            f"Pickup {name} failed: {action_result(observation)}; "
            f"player={current_observation['player']['position']}; object={entity['position']}"
        )
    return observation


def pick_ground_block(client: WorldClient, used: set[str]) -> str:
    entities = entity_map(client.observe())
    candidates = [
        entity
        for name, entity in entities.items()
        if name.startswith("Block_") and name not in used and float(entity["position"][1]) < 2.0
    ]
    if not candidates:
        raise RuntimeError("No unused ground block is available")
    entity = sorted(candidates, key=lambda item: int(item["name"].split("_")[1]))[0]
    x, _, z = (float(value) for value in entity["position"])
    move(client, [x + 3.2, 2.55, z], wait=1.2)
    entity = entity_map(client.observe())[entity["name"]]
    observation = client.input("Pickup", {"position": entity["position"]})
    time.sleep(0.35)
    if action_result(observation) != "PickupSuccess":
        raise RuntimeError(f"Pickup {entity['name']} failed: {action_result(observation)}")
    used.add(entity["name"])
    return entity["name"]


def climb_to_summit(client: WorldClient, modified: bool, log: list[dict[str, Any]]) -> None:
    tx = TRANSFORM_CHAIN_X if modified else (lambda x: x)
    approach = [tx(-12), 2.55, -12]
    # Approach laterally. Agent 9's memory correctly warns that approaching the
    # SteppingStone from its north face can wedge a carried rock.
    move(client, [0, 2.55, -12], wait=1.0)
    observation = move(client, approach, wait=1.5)
    log.append({"stage": "approach", "position": observation["player"]["position"]})
    route = [
        ("SteppingStone", [tx(-18), 5.05, -12], 5.05, 0.10),
        ("TallMesa", [tx(-25), 8.55, -20], 8.55, 0.14),
        ("TowerBase", [tx(-28), 9.55, -26], 9.55, 0.10),
        ("Summit", [tx(-28), 12.55, -30], 12.55, 0.16),
    ]
    for stage, target, expected_y, pause in route:
        observation = jump_move(client, target, expected_y, pause)
        log.append({"stage": stage, "position": observation["player"]["position"]})


def place_held(client: WorldClient, target: list[float], label: str) -> dict[str, Any]:
    observation = client.input("Place", {"position": target})
    time.sleep(0.8)
    if action_result(observation) != "PlaceSuccess":
        raise RuntimeError(f"Place {label} failed: {action_result(observation)} at {target}")
    return client.observe()


def descend(client: WorldClient, modified: bool) -> None:
    x = 23 if modified else -26
    client.input("Jump")
    time.sleep(0.12)
    client.input("MoveTo", {"position": [x, 2.55, -45]})
    time.sleep(1.8)
    position = client.observe()["player"]["position"]
    if float(position[1]) > 3.2:
        move(client, [x, 2.55, -45], wait=1.5)


def verify_environment(name: str, root: Path, port: int) -> dict[str, Any]:
    modified = name == "modified"
    world_dir = ROOT / f"worlds/mesa-island-{name}"
    run_dir = root / name
    process, log_handle, client = launch(world_dir, port, run_dir)
    route_log: list[dict[str, Any]] = []
    used_blocks: set[str] = set()
    tx = TRANSFORM_CHAIN_X if modified else (lambda x: x)
    stack_x = tx(-26)
    stand_x = tx(-26)
    spire_jump_x = tx(-29)
    spire_corner_x = tx(-29)
    spire_place_x = tx(-31)
    rock_stand = [2.5, 2.55, 18] if modified else [-31.4, 2.55, 22.5]
    status = "failed"
    error = None
    score_result: dict[str, Any] = {}
    crown_name = None
    try:
        time.sleep(0.6)
        pick_up_named(client, "Rock_1", rock_stand)
        climb_to_summit(client, modified, route_log)
        move(client, [stand_x, 12.55, -28], wait=0.5)
        place_held(client, [stack_x, 11.2, -31.5], "Rock_1")
        descend(client, modified)

        first_block = pick_ground_block(client, used_blocks)
        climb_to_summit(client, modified, route_log)
        move(client, [stand_x, 12.55, -28], wait=0.5)
        place_held(client, [stack_x, 12.7, -31.5], first_block)
        descend(client, modified)

        second_block = pick_ground_block(client, used_blocks)
        climb_to_summit(client, modified, route_log)
        move(client, [stand_x, 12.55, -28], wait=0.5)
        place_held(client, [stack_x, 13.45, -31.5], second_block)
        descend(client, modified)

        crown_name = pick_ground_block(client, used_blocks)
        climb_to_summit(client, modified, route_log)
        # Approach the ladder from the north. A diagonal walk from Summit's
        # center toward Agent 9's east-side perch can be consumed by the rock's
        # collision hull before the jump begins.
        move(client, [stack_x, 12.55, -28], wait=0.6)
        jump_move(client, [stack_x, 16.15, -31.5], 16.15, 0.16)
        spire_observation = jump_move(client, [spire_jump_x, 22.55, -33], 22.55, 0.16)
        route_log.append({"stage": "Spire", "position": spire_observation["player"]["position"]})
        move(client, [spire_corner_x, 22.55, -34], wait=0.35)
        place_held(client, [spire_place_x, 20.38, -32], crown_name)

        spire_center = (27.0, 10.0, -33.0) if modified else (-30.0, 10.0, -33.0)
        tracker = ScoreTracker(
            SpireGeometry(center=spire_center, size=(4.0, 20.0, 4.0)),
            settle_window_seconds=2.0,
            displacement_tolerance=0.12,
        )
        tracker.update(0.0, client.observe())
        time.sleep(2.3)
        score_result = tracker.update(2.3, client.observe())
        if score_result["score"] < 1 or crown_name not in score_result["objects"]:
            raise RuntimeError(f"Crown did not settle on Spire: {score_result}")
        status = "passed"
    except Exception as caught:
        error = repr(caught)
    recording, action_count = finish_run(process, log_handle, run_dir)
    return {
        "status": status,
        "passed": status == "passed",
        "error": error,
        "crown_object": crown_name,
        "score": score_result,
        "route": route_log,
        "world_actions": action_count,
        "recording": str(recording.relative_to(ROOT)) if recording else None,
        "action_log": str((run_dir / "action_log.jsonl").relative_to(ROOT)),
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--environment", choices=["original", "modified", "both"], default="both")
    args = parser.parse_args()
    run_id = f"object-transfer-pilot-{datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')}"
    root = RUNS_DIR / run_id
    root.mkdir(parents=True)
    report = {
        "run_id": run_id,
        "experimental_result": False,
    }
    environments = ["original", "modified"] if args.environment == "both" else [args.environment]
    for environment in environments:
        report[environment] = verify_environment(environment, root, 8087)
    report["ok"] = all(report[environment]["passed"] for environment in environments)
    write_json(root / "object_transfer_report.json", report)
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())

