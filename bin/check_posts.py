"""Lists posts, papers, or profiles with broken YAML headers or colliding URLs, with the fix for each.

Usage: python3 bin/check_posts.py   (exit 1 if anything is listed; CI runs it on every push)
"""
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent


def parse_header(text):
    if not text.startswith("---"):
        return None, ["the file must start with the --- line, with nothing above it, or the site skips it"]
    m = re.match(r"---[ \t]*\r?\n(.*?)\r?\n---", text, re.S)
    if not m:
        return None, ["the header has no closing --- line"]
    try:
        return (yaml.safe_load(m.group(1)) or {}), []
    except yaml.YAMLError as e:
        return None, [f"the header is not valid YAML: {str(e).splitlines()[0]}"]


def post_problems(text, papers, tasks):
    fm, errs = parse_header(text)
    if errs:
        return errs
    out = []
    if "paper" in fm and fm["paper"] not in papers:
        out.append(f"paper: {fm['paper']!r} is not one of: {', '.join(sorted(papers))}")
    if "task" in fm and fm["task"] not in tasks:
        out.append(f"task: {fm['task']!r} is not one of: {', '.join(sorted(tasks))}")
    return out


WARN_ASSET_BYTES = 25 * 1024 * 1024  # 25 MiB: emit a non-blocking GitHub Actions warning
MAX_ASSET_BYTES = 50 * 1024 * 1024   # 50 MiB: fail before bloating git history toward GitHub's 100 MB limit


def main():
    papers = {p.stem for p in (ROOT / "_papers").glob("*.md")}
    roles = yaml.safe_load((ROOT / "_data" / "roles.yml").read_text(encoding="utf-8"))
    tasks = {t["id"] for r in roles for t in r.get("tasks", [])}
    found = 0

    for folder in ("_papers", "_people"):
        for path in sorted((ROOT / folder).glob("*.md")):
            _, errs = parse_header(path.read_text(encoding="utf-8"))
            for err in errs:
                print(f"{folder}/{path.name}: {err}")
                found += 1

    seen_urls = {}
    for path in sorted((ROOT / "_posts").glob("*.md")):
        txt = path.read_text(encoding="utf-8")
        for p in post_problems(txt, papers, tasks):
            print(f"_posts/{path.name}: {p}")
            found += 1
        m = re.match(r"^(\d{4})-\d{2}-\d{2}-(.+)\.md$", path.name)
        if m:
            slug = re.sub(r"[^a-zA-Z0-9]+", "-", m.group(2)).strip("-").lower()
            url_key = f"/posts/{m.group(1)}/{slug}/"
            if url_key in seen_urls:
                print(f"_posts/{path.name}: URL {url_key} collides with _posts/{seen_urls[url_key]} (rename file to include your username)")
                found += 1
            else:
                seen_urls[url_key] = path.name
        else:
            print(f"_posts/{path.name}: filename must start with YYYY-MM-DD- (e.g. 2026-11-18-{path.name}) or the site skips it")
            found += 1

    assets_dir = ROOT / "assets"
    if assets_dir.exists():
        for asset in sorted(assets_dir.rglob("*")):
            if not asset.is_file():
                continue
            size = asset.stat().st_size
            rel = asset.relative_to(ROOT).as_posix()
            mb = size / (1024 * 1024)
            if size > MAX_ASSET_BYTES:
                print(f"::error file={rel}::{rel} is {mb:.1f} MiB (> 50 MiB limit). Compress it or host large videos/datasets externally (YouTube / GitHub Releases).")
                found += 1
            elif size > WARN_ASSET_BYTES:
                print(f"::warning file={rel}::{rel} is {mb:.1f} MiB (> 25 MiB). Consider compressing or hosting large videos/datasets externally so git clone stays fast.")

    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
