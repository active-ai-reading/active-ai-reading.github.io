from __future__ import annotations

from collections import defaultdict, deque
from dataclasses import dataclass
from math import dist
from typing import Any


@dataclass(frozen=True)
class SpireGeometry:
    center: tuple[float, float, float]
    size: tuple[float, float, float]

    @property
    def top_y(self) -> float:
        return self.center[1] + self.size[1] / 2

    @property
    def x_bounds(self) -> tuple[float, float]:
        return self.center[0] - self.size[0] / 2, self.center[0] + self.size[0] / 2

    @property
    def z_bounds(self) -> tuple[float, float]:
        return self.center[2] - self.size[2] / 2, self.center[2] + self.size[2] / 2


def _entity_key(entity: dict[str, Any]) -> str:
    return str(entity.get("id", entity.get("name", "unknown")))


def _bottom_y(entity: dict[str, Any]) -> float:
    aabb = entity.get("aabb") or {}
    if "min" in aabb:
        return float(aabb["min"][1])
    return float(entity["position"][1]) - float(entity["size"][1]) / 2


def _is_held(entity: dict[str, Any], observation: dict[str, Any]) -> bool:
    player = observation.get("player", {})
    player_pos = player.get("position")
    if not player_pos or entity.get("anchored"):
        return False
    held_target = (float(player_pos[0]), float(player_pos[1]) + 3.5, float(player_pos[2]))
    position = tuple(float(value) for value in entity["position"])
    return dist(position, held_target) <= 0.3


def raw_spire_candidates(
    observation: dict[str, Any],
    spire: SpireGeometry,
    horizontal_epsilon: float = 0.05,
    vertical_epsilon: float = 0.15,
) -> dict[str, dict[str, Any]]:
    """Return pickup objects geometrically over the Spire, before stability filtering.

    The object's center projection must fall inside the 4x4 Spire top. Its lower AABB
    face must be at or above the top surface. Held objects are explicitly excluded.
    """
    xmin, xmax = spire.x_bounds
    zmin, zmax = spire.z_bounds
    candidates: dict[str, dict[str, Any]] = {}
    for entity in observation.get("world", {}).get("entities", []):
        attributes = entity.get("attributes") or {}
        if attributes.get("IsPickupObject") is not True:
            continue
        x, _, z = (float(value) for value in entity["position"])
        if not (xmin - horizontal_epsilon <= x <= xmax + horizontal_epsilon):
            continue
        if not (zmin - horizontal_epsilon <= z <= zmax + horizontal_epsilon):
            continue
        if _bottom_y(entity) < spire.top_y - vertical_epsilon:
            continue
        if _is_held(entity, observation):
            continue
        candidates[_entity_key(entity)] = entity
    return candidates


class ScoreTracker:
    def __init__(
        self,
        spire: SpireGeometry,
        settle_window_seconds: float = 2.0,
        displacement_tolerance: float = 0.12,
    ) -> None:
        self.spire = spire
        self.settle_window_seconds = settle_window_seconds
        self.displacement_tolerance = displacement_tolerance
        self.histories: dict[str, deque[tuple[float, tuple[float, float, float]]]] = defaultdict(deque)
        self.first_placement_seconds: float | None = None

    def update(self, elapsed_seconds: float, observation: dict[str, Any]) -> dict[str, Any]:
        candidates = raw_spire_candidates(observation, self.spire)
        active = set(candidates)
        for key in list(self.histories):
            if key not in active:
                del self.histories[key]

        stable_names: list[str] = []
        for key, entity in candidates.items():
            position = tuple(float(value) for value in entity["position"])
            history = self.histories[key]
            history.append((elapsed_seconds, position))
            cutoff = elapsed_seconds - self.settle_window_seconds
            while len(history) > 1 and history[1][0] <= cutoff:
                history.popleft()
            covered = elapsed_seconds - history[0][0]
            max_displacement = max(dist(history[0][1], sample[1]) for sample in history)
            if covered >= self.settle_window_seconds and max_displacement <= self.displacement_tolerance:
                stable_names.append(str(entity.get("name", key)))

        score = len(stable_names)
        if score and self.first_placement_seconds is None:
            self.first_placement_seconds = elapsed_seconds
        return {
            "elapsed_seconds": round(elapsed_seconds, 3),
            "tick": observation.get("tick"),
            "raw_count": len(candidates),
            "score": score,
            "objects": sorted(stable_names),
            "first_placement_seconds": self.first_placement_seconds,
        }

