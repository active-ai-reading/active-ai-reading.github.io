#!/usr/bin/env python3
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

from common import ROOT, git_blob_oid


EXPECTED = {
    "data/published/initial-standard/EPISODIC_MEMORY.md": (
        1013,
        "95a1dbdb79da1d2f9d1dee58f5310d8446e8d3a9",
    ),
    "data/published/initial-standard/SEMANTIC_MEMORY.md": (
        2835,
        "707c98ac253c4e64c6dca9be14d2a3527b0ae3de",
    ),
    "data/published/initial-standard/SOUL.md": (
        957,
        "076459a59b1f4fb13a8e9b0a35e74140d5465027",
    ),
    "data/published/agent09-hour30/EPISODIC_MEMORY.jsonl": (
        230479,
        "7c2ba183072bad77ee6e3ba00fb131858dc6a54e",
    ),
    "data/published/agent09-hour30/SEMANTIC_MEMORY.md": (
        130827,
        "4437040e646e912dfd90d8c4df2e7812c6f28df9",
    ),
}

PUBLISHED_HELPERS = {
    "archimedes.py", "arm_cairns.py", "arrow.py", "asteroid_belt.py", "bigdipper.py",
    "bowl_throw.py", "bowling.py", "cassiopeia.py", "chevrons.py", "collect.py",
    "compass_rose.py", "crown.py", "crux.py", "eko.py", "face.py", "final_throw.py",
    "fourth_crown.py", "heart.py", "hexagram.py", "infinity.py", "jewel.py", "megastack.py",
    "megastack2.py", "mesa.py", "nearby.py", "obb_monument.py", "obelisk.py", "octagon.py",
    "orion.py", "outer_ring.py", "panorama.py", "peak_hop.py", "plus.py", "restore.py",
    "ring_target.py", "ring_yaw0.py", "rock_anchor.py", "solar_system.py", "spiral.py", "star.py",
    "summit_hop.py", "sundial.py", "survey.py", "triskelion.py", "whoami.py", "xcross.py",
    "yawgate.py",
}


def main() -> int:
    checks = []
    ok = True
    for relative, (expected_size, expected_oid) in EXPECTED.items():
        path = ROOT / relative
        exists = path.is_file()
        size = path.stat().st_size if exists else None
        oid = git_blob_oid(path) if exists else None
        passed = exists and size == expected_size and oid == expected_oid
        ok &= passed
        checks.append(
            {
                "path": relative,
                "exists": exists,
                "size": size,
                "expected_size": expected_size,
                "git_blob_oid": oid,
                "expected_git_blob_oid": expected_oid,
                "passed": passed,
            }
        )

    experienced_dir = ROOT / "data/published/agent09-hour30"
    memory_text = "\n".join(
        (experienced_dir / name).read_text(encoding="utf-8")
        for name in ("SEMANTIC_MEMORY.md", "EPISODIC_MEMORY.jsonl")
    )
    referenced_scripts = sorted(set(re.findall(r"(?<![\w.-])([A-Za-z][\w-]*\.py)\b", memory_text)))
    present_scripts = sorted(path.name for path in experienced_dir.glob("*.py"))
    report = {
        "ok": ok,
        "checks": checks,
        "published_agent09_workspace_file_count": 51,
        "published_agent09_non_memory_python_file_count": 47,
        "referenced_python_helpers": referenced_scripts,
        "referenced_helper_count": len(referenced_scripts),
        "referenced_helpers_present_in_published_workspace": sorted(PUBLISHED_HELPERS & set(referenced_scripts)),
        "referenced_names_absent_from_final_published_workspace": sorted(set(referenced_scripts) - PUBLISHED_HELPERS),
        "python_helpers_transferred": present_scripts,
        "memory_only_limitation": (
            "Agent 9's memories reference helper scripts, but C/D intentionally transfer only "
            "the unedited semantic and episodic memories. Those executable artifacts are absent."
        ),
    }
    print(json.dumps(report, indent=2))
    return 0 if ok and not present_scripts else 1


if __name__ == "__main__":
    sys.exit(main())

