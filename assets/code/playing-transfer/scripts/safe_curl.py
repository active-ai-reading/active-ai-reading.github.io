#!/usr/bin/python3
"""A tiny curl-compatible wrapper restricted to the assigned local world.

It intentionally implements only the flags used by Mesa Island's API examples.
The runner places this executable first on PATH. Claude Code permissions allow
direct calls and calls from the restricted Python helper runner; both routes are
limited to the assigned world and cannot reach project sources or other runs.
"""
from __future__ import annotations

import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path


def fail(message: str, code: int = 2) -> int:
    print(f"curl: {message}", file=sys.stderr)
    return code


def main(argv: list[str]) -> int:
    base = os.environ.get("WORLD_BASE_URL", "").rstrip("/")
    if not base:
        return fail("WORLD_BASE_URL is not set")
    method: str | None = None
    headers: dict[str, str] = {}
    data: bytes | None = None
    output: Path | None = None
    url: str | None = None
    index = 0
    while index < len(argv):
        arg = argv[index]
        if arg in {"-s", "-S", "-sS", "--silent", "--show-error", "-f", "--fail"}:
            index += 1
            continue
        if arg in {"-X", "--request", "-H", "--header", "-d", "--data", "--data-raw", "-o", "--output"}:
            if index + 1 >= len(argv):
                return fail(f"option {arg} requires a value")
            value = argv[index + 1]
            if arg in {"-X", "--request"}:
                method = value.upper()
            elif arg in {"-H", "--header"}:
                if ":" not in value:
                    return fail("malformed header")
                name, header_value = value.split(":", 1)
                if name.strip().lower() not in {"x-session", "content-type"}:
                    return fail(f"header {name!r} is not allowed")
                headers[name.strip()] = header_value.strip()
            elif arg in {"-d", "--data", "--data-raw"}:
                if value.startswith("@"):
                    return fail("reading request data from files is disabled")
                data = value.encode()
            else:
                candidate = Path(value)
                if candidate.is_absolute() or ".." in candidate.parts:
                    return fail("output must be a relative path inside the workspace")
                output = (Path.cwd() / candidate).resolve()
                if Path.cwd().resolve() not in output.parents and output != Path.cwd().resolve():
                    return fail("output escaped the workspace")
            index += 2
            continue
        if arg.startswith("-"):
            return fail(f"option {arg!r} is disabled")
        if url is not None:
            return fail("only one URL is allowed")
        url = arg
        index += 1

    if url is None:
        return fail("no URL supplied")
    parsed_base = urllib.parse.urlsplit(base)
    parsed_url = urllib.parse.urlsplit(url)
    if (parsed_url.scheme, parsed_url.hostname, parsed_url.port) != (
        parsed_base.scheme,
        parsed_base.hostname,
        parsed_base.port,
    ):
        return fail("only the assigned local world is reachable")
    allowed_paths = {"/api.md", "/observe", "/observe/image", "/input", "/chat", "/chat/messages"}
    if parsed_url.path not in allowed_paths:
        return fail(f"endpoint {parsed_url.path!r} is not allowed")
    if method is None:
        method = "POST" if data is not None else "GET"

    request = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            body = response.read()
    except urllib.error.HTTPError as error:
        body = error.read()
        if body:
            sys.stdout.buffer.write(body)
        return 22
    except urllib.error.URLError as error:
        return fail(str(error), 7)

    if output is not None:
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_bytes(body)
    else:
        sys.stdout.buffer.write(body)
        if body and not body.endswith(b"\n"):
            sys.stdout.buffer.write(b"\n")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

