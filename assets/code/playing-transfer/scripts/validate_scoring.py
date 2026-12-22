#!/usr/bin/env python3
from __future__ import annotations

import json
import sys

from scoring import ScoreTracker, SpireGeometry


SPIRE = SpireGeometry(center=(-30.0, 10.0, -33.0), size=(4.0, 20.0, 4.0))


def entity(identifier: int, name: str, position: list[float], size: list[float] | None = None) -> dict:
    size = size or [0.75, 0.75, 0.75]
    return {
        "id": identifier,
        "name": name,
        "position": position,
        "size": size,
        "aabb": {
            "min": [position[0] - size[0] / 2, position[1] - size[1] / 2, position[2] - size[2] / 2],
            "max": [position[0] + size[0] / 2, position[1] + size[1] / 2, position[2] + size[2] / 2],
        },
        "anchored": False,
        "attributes": {"IsPickupObject": True},
    }


def observation(entities: list[dict], player: list[float] | None = None) -> dict:
    return {
        "tick": 1,
        "player": {"position": player or [0.0, 2.55, 0.0]},
        "world": {"entities": entities},
    }


def settled_score(samples: list[tuple[float, dict]]) -> int:
    tracker = ScoreTracker(SPIRE, settle_window_seconds=2.0, displacement_tolerance=0.12)
    result = None
    for elapsed, sample in samples:
        result = tracker.update(elapsed, sample)
    assert result is not None
    return int(result["score"])


def main() -> int:
    on_spire = entity(1, "Block_1", [-30.0, 20.375, -33.0])
    outside = entity(2, "Block_2", [-27.5, 20.375, -33.0])
    second_layer = entity(3, "Block_3", [-30.0, 21.125, -33.0])
    held = entity(4, "Block_4", [-30.0, 23.5, -33.0])

    cases = {
        "one_settled_object": (
            settled_score([(0.0, observation([on_spire])), (1.0, observation([on_spire])), (2.1, observation([on_spire]))]),
            1,
        ),
        "two_object_stack": (
            settled_score(
                [(0.0, observation([on_spire, second_layer])), (2.1, observation([on_spire, second_layer]))]
            ),
            2,
        ),
        "outside_projection": (
            settled_score([(0.0, observation([outside])), (2.1, observation([outside]))]),
            0,
        ),
        "held_object_excluded": (
            settled_score(
                [(0.0, observation([held], [-30.0, 20.0, -33.0])), (2.1, observation([held], [-30.0, 20.0, -33.0]))]
            ),
            0,
        ),
        "flyover_not_settled": (
            settled_score(
                [
                    (0.0, observation([entity(5, "Block_5", [-30.0, 22.0, -33.0])])),
                    (1.0, observation([entity(5, "Block_5", [-30.0, 23.0, -33.0])])),
                    (2.1, observation([entity(5, "Block_5", [-30.0, 21.0, -33.0])])),
                ]
            ),
            0,
        ),
    }
    report = {name: {"actual": actual, "expected": expected, "passed": actual == expected} for name, (actual, expected) in cases.items()}
    report["ok"] = all(item["passed"] for item in report.values())
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())

