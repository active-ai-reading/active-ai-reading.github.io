from __future__ import annotations

import json
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any


class WorldClient:
    def __init__(self, base_url: str, session: str | None = None, timeout: float = 5.0) -> None:
        self.base_url = base_url.rstrip("/")
        self.session = session
        self.timeout = timeout

    def request(
        self,
        method: str,
        path: str,
        payload: dict[str, Any] | None = None,
        headers: dict[str, str] | None = None,
    ) -> Any:
        body = None if payload is None else json.dumps(payload).encode()
        request_headers = dict(headers or {})
        if body is not None:
            request_headers["Content-Type"] = "application/json"
        if self.session:
            request_headers["X-Session"] = self.session
        request = urllib.request.Request(
            f"{self.base_url}{path}", data=body, headers=request_headers, method=method
        )
        with urllib.request.urlopen(request, timeout=self.timeout) as response:
            data = response.read()
            content_type = response.headers.get("Content-Type", "")
            if "json" in content_type:
                return json.loads(data)
            return data.decode("utf-8", errors="replace")

    def wait_until_ready(self, deadline_seconds: float = 30.0) -> None:
        deadline = time.monotonic() + deadline_seconds
        last_error: Exception | None = None
        while time.monotonic() < deadline:
            try:
                self.request("GET", "/api.md")
                return
            except (OSError, urllib.error.URLError) as error:
                last_error = error
                time.sleep(0.2)
        raise TimeoutError(f"World did not become ready: {last_error}")

    def join(self, name: str) -> dict[str, Any]:
        encoded = urllib.parse.quote(name)
        joined = self.request("POST", f"/join?name={encoded}")
        self.session = joined["session"]
        return joined

    def observe(self) -> dict[str, Any]:
        return self.request("GET", "/observe")

    def input(self, input_type: str, data: dict[str, Any] | None = None) -> dict[str, Any]:
        return self.request("POST", "/input", {"type": input_type, "data": data or {}})

