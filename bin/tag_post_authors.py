#!/usr/bin/env python3
"""Tag a post's authors the first time someone comments on it.

Comments under posts are giscus threads in this repo's Discussions, one per page, titled with
the page's path (posts/2026/<slug>/). GitHub tells no one about a new thread unless they are
mentioned, so on a new comment this posts one "cc @author" reply. Being mentioned also
subscribes the authors to every later comment in the thread, so it is done once per thread.

Run by .github/workflows/tag-post-authors.yml with GH_TOKEN, DISCUSSION_ID, DISCUSSION_TITLE
and COMMENTER set. `python3 bin/tag_post_authors.py posts/2026/<slug>/` only prints the authors.
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MARKER = "<!-- tag-post-authors -->"
NOT_ACCOUNTS = {"course-team"}  # bylines that are not GitHub users: never mention them


def authors_for(page_path):
    """GitHub usernames in the `by:` line of the post served at page_path, or [] if none."""
    m = re.fullmatch(r"/?posts/(\d{4})/([^/]+)/?", page_path.strip())
    if not m:
        return []
    year, slug = m.groups()
    for f in (ROOT / "_posts").glob(f"{year}-*.md"):
        if f.stem[11:].lower() != slug.lower():
            continue
        by = re.search(r"^by:\s*([^#\n]*)", f.read_text(encoding="utf-8"), re.M)
        if not by:
            return []
        names = by.group(1).strip().strip("[]").split(",")
        names = [n.strip().strip("\"'") for n in names]
        return [n for n in names if n and n.lower() not in NOT_ACCOUNTS]
    return []


def gql(query, **variables):
    args = ["gh", "api", "graphql", "-f", f"query={query}"]
    for k, v in variables.items():
        args += ["-f", f"{k}={v}"]
    return json.loads(subprocess.check_output(args))["data"]


def main():
    if len(sys.argv) > 1:
        print(" ".join(authors_for(sys.argv[1])))
        return
    thread = os.environ["DISCUSSION_ID"]
    commenter = os.environ.get("COMMENTER", "").lower()
    authors = [a for a in authors_for(os.environ["DISCUSSION_TITLE"]) if a.lower() != commenter]
    if not authors:
        return  # not a post, or its only author is the one commenting: wait for someone else
    comments = gql(
        "query($d:ID!){node(id:$d){... on Discussion{comments(first:100){nodes{body}}}}}", d=thread
    )["node"]["comments"]["nodes"]
    if any(MARKER in c["body"] for c in comments):
        return
    mentions = " ".join(f"@{a}" for a in authors)
    gql(
        "mutation($d:ID!,$b:String!){addDiscussionComment(input:{discussionId:$d,body:$b}){comment{id}}}",
        d=thread,
        b=f"cc {mentions}: there is a new comment on your post.\n\n{MARKER}",
    )


if __name__ == "__main__":
    main()
