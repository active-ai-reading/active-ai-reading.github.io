#!/usr/bin/env python3
from __future__ import annotations

import argparse
import os
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from common import ROOT, git_blob_oid


REVISION = "a144e9813e9498d807b5d882f55769d6b7608d0d"
FILES = {
    "materials/initial_workspace/standard/EPISODIC_MEMORY.md": (
        ROOT / "data/published/initial-standard/EPISODIC_MEMORY.md",
        "95a1dbdb79da1d2f9d1dee58f5310d8446e8d3a9",
    ),
    "materials/initial_workspace/standard/SEMANTIC_MEMORY.md": (
        ROOT / "data/published/initial-standard/SEMANTIC_MEMORY.md",
        "707c98ac253c4e64c6dca9be14d2a3527b0ae3de",
    ),
    "materials/initial_workspace/standard/SOUL.md": (
        ROOT / "data/published/initial-standard/SOUL.md",
        "076459a59b1f4fb13a8e9b0a35e74140d5465027",
    ),
    "claude_13agents/agent09/hour_30/workspace/EPISODIC_MEMORY.jsonl": (
        ROOT / "data/published/agent09-hour30/EPISODIC_MEMORY.jsonl",
        "7c2ba183072bad77ee6e3ba00fb131858dc6a54e",
    ),
    "claude_13agents/agent09/hour_30/workspace/SEMANTIC_MEMORY.md": (
        ROOT / "data/published/agent09-hour30/SEMANTIC_MEMORY.md",
        "4437040e646e912dfd90d8c4df2e7812c6f28df9",
    ),
}


def main() -> int:
    parser = argparse.ArgumentParser(description="Download only the five published memory files used here.")
    parser.add_argument("--force", action="store_true", help="Replace a mismatching local file.")
    args = parser.parse_args()
    for remote, (target, expected_oid) in FILES.items():
        if target.exists() and git_blob_oid(target) == expected_oid:
            print(f"verified {target.relative_to(ROOT)}")
            continue
        if target.exists() and not args.force:
            print(f"refusing to replace mismatching file: {target}", file=sys.stderr)
            return 2
        target.parent.mkdir(parents=True, exist_ok=True)
        encoded = urllib.parse.quote(remote, safe="/")
        url = f"https://huggingface.co/datasets/nacloos/machine-playing-paper/resolve/{REVISION}/{encoded}"
        temporary = target.with_suffix(target.suffix + ".part")
        print(f"downloading {remote}")
        urllib.request.urlretrieve(url, temporary)
        actual = git_blob_oid(temporary)
        if actual != expected_oid:
            temporary.unlink(missing_ok=True)
            raise RuntimeError(f"Git blob mismatch for {remote}: expected {expected_oid}, got {actual}")
        os.replace(temporary, target)
    return 0


if __name__ == "__main__":
    sys.exit(main())

