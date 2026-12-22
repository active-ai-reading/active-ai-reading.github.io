#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import sqlite3
import sys
from pathlib import Path


def extract(recording: Path, output: Path | None = None) -> list[dict]:
    connection = sqlite3.connect(f"file:{recording}?mode=ro", uri=True)
    connection.row_factory = sqlite3.Row
    try:
        rows = connection.execute(
            "SELECT tick, time_ms, agent_id, input_type, data FROM inputs ORDER BY tick, rowid"
        ).fetchall()
    finally:
        connection.close()
    actions = [
        {
            "tick": row["tick"],
            "time_ms": row["time_ms"],
            "agent_id": row["agent_id"],
            "input_type": row["input_type"],
            "data": json.loads(row["data"]),
        }
        for row in rows
    ]
    if output is not None:
        output.parent.mkdir(parents=True, exist_ok=True)
        with output.open("w", encoding="utf-8") as handle:
            for action in actions:
                handle.write(json.dumps(action, sort_keys=True) + "\n")
    return actions


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("recording", type=Path)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    actions = extract(args.recording, args.output)
    counts: dict[str, int] = {}
    for action in actions:
        counts[action["input_type"]] = counts.get(action["input_type"], 0) + 1
    print(json.dumps({"world_actions": len(actions), "by_type": counts}, indent=2, sort_keys=True))
    return 0


if __name__ == "__main__":
    sys.exit(main())

