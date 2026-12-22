#!/usr/bin/env python3
from __future__ import annotations

import os
import platform
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

from common import ROOT, sha256_file


TOOLS = ROOT / ".tools"
CLAWBLOX_VERSION = "0.1.5"
CLAWBLOX_SHA256 = "e0a2ae90b6dea05a34585ab66765291080f9ce72b24e700f96b152df834e1ad1"
ESBUILD_VERSION = "0.28.2"
ESBUILD_SHA256 = "10b6243df618d374bb2d5c9cfbe7052e1405f6aa4e53a6164f11a91b9f2e1384"
CLAWBLOX_SOURCE_COMMIT = "e5547b44adcac9df210b26b8394ed7af0dee8e76"
PLAYER_ASSET_SHA256 = "f4aceb09aa2e1d1cf022ee7625c75e848dd4e19a3cb67fd2708676244efd0874"


def install_clawblox() -> None:
    target = TOOLS / f"clawblox-{CLAWBLOX_VERSION}"
    if target.exists() and sha256_file(target) == CLAWBLOX_SHA256:
        print(f"verified {target.relative_to(ROOT)}")
        return
    url = f"https://releases.clawblox.com/{CLAWBLOX_VERSION}/darwin-arm64/clawblox"
    temporary = target.with_suffix(".part")
    urllib.request.urlretrieve(url, temporary)
    if sha256_file(temporary) != CLAWBLOX_SHA256:
        temporary.unlink(missing_ok=True)
        raise RuntimeError("Clawblox checksum mismatch")
    os.replace(temporary, target)
    target.chmod(0o755)


def install_esbuild() -> None:
    target = TOOLS / f"esbuild-{ESBUILD_VERSION}"
    if target.exists() and sha256_file(target) == ESBUILD_SHA256:
        print(f"verified {target.relative_to(ROOT)}")
    else:
        npm = shutil.which("npm")
        if not npm:
            raise RuntimeError("npm is required to install the pinned esbuild binary")
        with tempfile.TemporaryDirectory(prefix="playing-transfer-esbuild-") as temporary:
            subprocess.run(
                [npm, "install", "--prefix", temporary, f"esbuild@{ESBUILD_VERSION}"],
                check=True,
            )
            source = Path(temporary) / "node_modules/esbuild/bin/esbuild"
            shutil.copy2(source, target)
        target.chmod(0o755)
        if sha256_file(target) != ESBUILD_SHA256:
            target.unlink(missing_ok=True)
            raise RuntimeError("esbuild checksum mismatch")
    link = TOOLS / "esbuild"
    link.unlink(missing_ok=True)
    link.symlink_to(target.name)


def install_player_asset() -> None:
    targets = [
        ROOT / "worlds" / world / "assets/player.glb"
        for world in ("mesa-island-original", "mesa-island-modified")
    ]
    missing = []
    for target in targets:
        if not target.exists():
            missing.append(target)
        elif sha256_file(target) != PLAYER_ASSET_SHA256:
            raise RuntimeError(f"Existing player asset checksum mismatch: {target.relative_to(ROOT)}")
    if not missing:
        print("verified both Mesa Island player assets")
        return

    url = (
        f"https://raw.githubusercontent.com/nacloos/clawblox/{CLAWBLOX_SOURCE_COMMIT}"
        "/worlds/mesa-island/assets/player.glb"
    )
    with tempfile.TemporaryDirectory(prefix="playing-transfer-player-") as temporary:
        download = Path(temporary) / "player.glb"
        urllib.request.urlretrieve(url, download)
        if sha256_file(download) != PLAYER_ASSET_SHA256:
            raise RuntimeError("Clawblox player asset checksum mismatch")
        for target in missing:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(download, target)
            print(f"installed {target.relative_to(ROOT)}")


def main() -> int:
    if platform.system() != "Darwin" or platform.machine() != "arm64":
        print("This bootstrap is pinned for the inspected darwin-arm64 host.", file=sys.stderr)
        return 2
    TOOLS.mkdir(parents=True, exist_ok=True)
    install_clawblox()
    install_esbuild()
    install_player_asset()
    return 0


if __name__ == "__main__":
    sys.exit(main())

