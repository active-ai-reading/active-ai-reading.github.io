#!/usr/bin/env python3
from __future__ import annotations

import csv
import json
import sys
from collections import defaultdict

from common import RESULTS_DIR, ROOT, write_json


CONDITIONS = ["A", "B", "C", "D"]
COLORS = {"A": "#687583", "B": "#687583", "C": "#146087", "D": "#9C481E"}


def read_measurements() -> list[dict]:
    with (RESULTS_DIR / "measurements.csv").open(encoding="utf-8", newline="") as handle:
        return [row for row in csv.DictReader(handle) if row["status"] == "complete"]


def mean(values: list[float]) -> float:
    return sum(values) / len(values)


def main() -> int:
    rows = read_measurements()
    if not rows:
        print("No completed experimental runs. Refusing to create result plots from empty or pilot data.")
        return 2
    try:
        import matplotlib

        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        from matplotlib.ticker import MaxNLocator
    except ImportError:
        print("matplotlib is required: python3 -m pip install -r requirements.txt", file=sys.stderr)
        return 2

    by_condition: dict[str, list[float]] = defaultdict(list)
    by_replicate: dict[str, dict[str, float]] = defaultdict(dict)
    trajectories = []
    for row in rows:
        score = float(row["final_score"])
        condition = row["condition"]
        replicate = row["replicate"]
        trajectory = ROOT / row["trajectory_path"]
        with trajectory.open(encoding="utf-8", newline="") as handle:
            samples = list(csv.DictReader(handle))
        if not samples or float(samples[-1]["score"]) != score:
            raise ValueError(f"Missing samples or endpoint mismatch in {trajectory}")
        if condition in by_replicate[replicate]:
            raise ValueError(f"Duplicate completed run for replicate {replicate}, condition {condition}")
        by_condition[condition].append(score)
        by_replicate[replicate][condition] = score
        trajectories.append((condition, samples))

    contrasts = []
    for replicate, scores in sorted(by_replicate.items()):
        if all(condition in scores for condition in CONDITIONS):
            c_minus_a = scores["C"] - scores["A"]
            d_minus_b = scores["D"] - scores["B"]
            contrasts.append(
                {
                    "replicate": int(replicate),
                    "C_minus_A": c_minus_a,
                    "D_minus_B": d_minus_b,
                    "difference_in_differences": d_minus_b - c_minus_a,
                }
            )

    summary = {
        "completed_runs": len(rows),
        "condition_scores": {condition: by_condition.get(condition, []) for condition in CONDITIONS},
        "condition_means": {
            condition: mean(by_condition[condition]) if by_condition.get(condition) else None
            for condition in CONDITIONS
        },
        "within_replicate_contrasts": contrasts,
        "interpretation_warning": (
            "These are exploratory measurements. Repeated evaluations reuse one published memory history "
            "and are not independently acquired experience histories."
        ),
    }
    if contrasts:
        for key in ("C_minus_A", "D_minus_B", "difference_in_differences"):
            summary[f"mean_{key}"] = mean([item[key] for item in contrasts])
    write_json(RESULTS_DIR / "analysis_summary.json", summary)

    plots = RESULTS_DIR / "plots"
    plots.mkdir(parents=True, exist_ok=True)
    figure, axis = plt.subplots(figsize=(7.2, 4.2), layout="constrained")
    x_positions = list(range(len(CONDITIONS)))
    for index, condition in enumerate(CONDITIONS):
        scores = by_condition.get(condition, [])
        if not scores:
            axis.annotate("No data", (index, 0), xytext=(0, 9), textcoords="offset points", ha="center")
            continue
        average = mean(scores)
        axis.bar(index, average, width=0.55, color=COLORS[condition], alpha=0.78)
        axis.annotate(f"{average:g}", (index, max(scores)), xytext=(0, 8),
                      textcoords="offset points", ha="center")
        for point_index, score in enumerate(scores):
            jitter = (point_index - (len(scores) - 1) / 2) * 0.045
            axis.scatter(index + jitter, score, color=COLORS[condition], edgecolor="white", s=38, zorder=3)
    axis.set_xticks(x_positions, ["A · Original\nInitial", "B · Modified\nInitial",
                                 "C · Original\nExperienced", "D · Modified\nExperienced"])
    axis.set_ylim(-0.35, max(1, max(float(row["final_score"]) for row in rows)) + 1)
    axis.yaxis.set_major_locator(MaxNLocator(integer=True))
    axis.set_ylabel("Stable objects on the Spire")
    axis.set_title("Final Spire score by condition", loc="left")
    axis.set_axisbelow(True)
    axis.grid(axis="y", color="#E3E7EB")
    axis.spines[["top", "right"]].set_visible(False)
    figure.savefig(plots / "condition_comparison.png", dpi=180)
    plt.close(figure)

    figure, axes = plt.subplots(1, 2, figsize=(8, 4.0), sharex=True, sharey=True, layout="constrained")
    figure.suptitle("Stable placements on the Spire over time", x=0.03, ha="left")
    for axis, title, conditions in zip(axes, ("Original island", "Modified island"), ("AC", "BD")):
        for condition, samples in trajectories:
            if condition not in conditions:
                continue
            initial = condition in "AB"
            axis.step(
                [float(sample["elapsed_seconds"]) / 60 for sample in samples],
                [float(sample["score"]) for sample in samples],
                where="post",
                color=COLORS[condition],
                linestyle="--" if initial else "-",
                zorder=3 if initial else 2,
                label=f"{condition} · {'Initial' if initial else 'Experienced'}",
            )
        handles, labels = axis.get_legend_handles_labels()
        unique = dict(zip(labels, handles))
        if unique:
            axis.legend(unique.values(), unique.keys(), loc="upper left", frameon=False)
        axis.set_title(title, loc="left")
        axis.yaxis.set_major_locator(MaxNLocator(integer=True))
        axis.set_axisbelow(True)
        axis.grid(axis="y", color="#E3E7EB")
        axis.spines[["top", "right"]].set_visible(False)
    axes[0].set(xlim=(0, None), ylim=(-0.35, None), ylabel="Stable objects on the Spire")
    figure.supxlabel("Elapsed time (minutes)")
    figure.savefig(plots / "performance_over_time.png", dpi=180)
    plt.close(figure)
    print(json.dumps(summary, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())

