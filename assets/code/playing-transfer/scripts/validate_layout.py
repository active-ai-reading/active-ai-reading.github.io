#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import itertools
import json
import math
import re
import sys
from pathlib import Path

from common import CONFIG_DIR, ROOT, load_json


MESA_PATTERN = re.compile(
    r'\{ name = "(?P<name>[^"]+)",\s+size = \{(?P<size>[^}]+)\},\s+pos = \{(?P<pos>[^}]+)\} \}'
)
VECTOR_PATTERN = re.compile(r"Vector3\.new\(([^)]+)\)")


def numbers(text: str) -> list[float]:
    return [float(value.strip()) for value in text.split(",")]


def extract_world(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    mesa_text = text.split("local mesas = {", 1)[1].split("}\n\nfor _, m", 1)[0]
    mesas = {
        match.group("name"): {
            "size": numbers(match.group("size")),
            "position": numbers(match.group("pos")),
        }
        for match in MESA_PATTERN.finditer(mesa_text)
    }
    rock_match = re.search(r"ROCK_SPAWN_POSITION = Vector3\.new\(([^)]+)\)", text)
    ring_match = re.search(r'createRing\("Ring_1", Vector3\.new\(([^)]+)\)', text)
    pile_text = text.split("local baseBlockPile = {", 1)[1].split("}\n\nfor index", 1)[0]
    blocks = [numbers(match.group(1)) for match in VECTOR_PATTERN.finditer(pile_text)]
    if not rock_match or not ring_match:
        raise ValueError(f"Could not parse movable spawns from {path}")
    return {
        "text": text,
        "mesas": mesas,
        "rock": numbers(rock_match.group(1)),
        "ring": numbers(ring_match.group(1)),
        "blocks": blocks,
    }


def aabb(position: list[float], size: list[float]) -> tuple[list[float], list[float]]:
    return (
        [position[index] - size[index] / 2 for index in range(3)],
        [position[index] + size[index] / 2 for index in range(3)],
    )


def overlap_pairs(mesas: dict) -> set[tuple[str, str]]:
    overlaps = set()
    for left_name, right_name in itertools.combinations(sorted(mesas), 2):
        left = aabb(mesas[left_name]["position"], mesas[left_name]["size"])
        right = aabb(mesas[right_name]["position"], mesas[right_name]["size"])
        positive_overlap = all(
            min(left[1][axis], right[1][axis]) - max(left[0][axis], right[0][axis]) > 1e-6
            for axis in range(3)
        )
        if positive_overlap:
            overlaps.add((left_name, right_name))
    return overlaps


def tree_digest(root: Path, excluded: set[str]) -> str:
    digest = hashlib.sha256()
    for path in sorted(item for item in root.rglob("*") if item.is_file()):
        relative = path.relative_to(root).as_posix()
        if relative in excluded or relative.startswith(".clawblox/"):
            continue
        digest.update(relative.encode())
        digest.update(b"\0")
        digest.update(path.read_bytes())
    return digest.hexdigest()


def main() -> int:
    manifest = load_json(CONFIG_DIR / "layouts.json")
    original_dir = ROOT / "worlds/mesa-island-original"
    modified_dir = ROOT / "worlds/mesa-island-modified"
    original = extract_world(original_dir / "main.lua")
    modified = extract_world(modified_dir / "main.lua")
    checks: dict[str, dict] = {}

    expected_names = set(manifest["mesas"])
    checks["same_mesa_names"] = {
        "passed": set(original["mesas"]) == set(modified["mesas"]) == expected_names,
        "original_count": len(original["mesas"]),
        "modified_count": len(modified["mesas"]),
    }
    checks["same_mesa_sizes"] = {
        "passed": all(original["mesas"][name]["size"] == modified["mesas"][name]["size"] for name in expected_names)
    }
    checks["same_object_quantities"] = {
        "passed": len(original["blocks"]) == len(modified["blocks"]) == 12
    }
    checks["same_nonlayout_world_files"] = {
        "passed": tree_digest(original_dir, {"main.lua", "world.toml"})
        == tree_digest(modified_dir, {"main.lua", "world.toml"})
    }
    original_toml = (original_dir / "world.toml").read_text(encoding="utf-8").splitlines()[2:]
    modified_toml = (modified_dir / "world.toml").read_text(encoding="utf-8").splitlines()[2:]
    checks["same_world_interfaces_and_engine_settings"] = {"passed": original_toml == modified_toml}

    manifest_matches = True
    for name, item in manifest["mesas"].items():
        manifest_matches &= original["mesas"][name]["position"] == item["original"]
        manifest_matches &= modified["mesas"][name]["position"] == item["modified"]
        manifest_matches &= original["mesas"][name]["size"] == item["size"]
    manifest_matches &= original["rock"] == manifest["movable_spawns"]["Rock_1"]["original"]
    manifest_matches &= modified["rock"] == manifest["movable_spawns"]["Rock_1"]["modified"]
    manifest_matches &= original["ring"] == manifest["movable_spawns"]["Ring_1"]["original"]
    manifest_matches &= modified["ring"] == manifest["movable_spawns"]["Ring_1"]["modified"]
    checks["lua_matches_preregistered_manifest"] = {"passed": manifest_matches}

    block_transform_ok = all(
        math.isclose(new[0], -old[0])
        and math.isclose(new[1], old[1])
        and math.isclose(new[2], old[2] + 9)
        for old, new in zip(original["blocks"], modified["blocks"], strict=True)
    )
    checks["block_pile_controlled_transform"] = {"passed": block_transform_ok}

    chain = manifest["climbing_chain"]
    chain_transform_ok = all(
        modified["mesas"][name]["position"]
        == [
            -original["mesas"][name]["position"][0] - 3,
            original["mesas"][name]["position"][1],
            original["mesas"][name]["position"][2],
        ]
        for name in chain
    )
    checks["climbing_chain_isometry"] = {"passed": chain_transform_ok}

    original_distances = {
        f"{left}->{right}": math.dist(original["mesas"][left]["position"], original["mesas"][right]["position"])
        for left, right in zip(chain, chain[1:])
    }
    modified_distances = {
        f"{left}->{right}": math.dist(modified["mesas"][left]["position"], modified["mesas"][right]["position"])
        for left, right in zip(chain, chain[1:])
    }
    checks["same_chain_center_distances"] = {
        "passed": all(math.isclose(original_distances[key], modified_distances[key]) for key in original_distances),
        "original": original_distances,
        "modified": modified_distances,
    }

    original_overlaps = overlap_pairs(original["mesas"])
    modified_overlaps = overlap_pairs(modified["mesas"])
    checks["no_new_mesa_intersections"] = {
        "passed": modified_overlaps <= original_overlaps,
        "original_overlaps": sorted(original_overlaps),
        "modified_overlaps": sorted(modified_overlaps),
        "new_overlaps": sorted(modified_overlaps - original_overlaps),
    }

    unchanged_names = expected_names - set(chain)
    checks["not_a_whole_world_coordinate_remap"] = {
        "passed": all(
            original["mesas"][name]["position"] == modified["mesas"][name]["position"]
            for name in unchanged_names
        )
        and original["ring"] != modified["ring"]
        and original["rock"] != modified["rock"],
    }

    ok = all(check["passed"] for check in checks.values())
    print(json.dumps({"ok": ok, "checks": checks}, indent=2, sort_keys=True))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())

