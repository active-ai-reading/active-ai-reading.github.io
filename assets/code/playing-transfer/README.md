# Playing Transfer

This seminar experiment reproduces the objects-on-spire task from [*Is This Machine Playing?*](https://machineplaying.org/paper/) on the original Mesa Island and extends it to a modified layout. The four runs used Claude Code 2.1.353 with Sonnet 5.5 at medium effort and a 600-second budget. The observed order was A, B, D, C.

| Island | Initial memory | Agent 9 hour-30 memory |
| --- | ---: | ---: |
| Original | A: 0 | C: 7 |
| Modified | B: 0 | D: 2 |

The counts measure stable pickup objects on top of the Spire at the end. The evaluator checks the object's position against the Spire footprint and height, excludes held objects, and requires at least two seconds of stability. The [measurements](results/measurements.csv), [score trajectories](results/trajectories/), and [computed contrasts](results/analysis_summary.json) are included. Trajectory files contain elapsed time and the stable count. The local runner also generates private transcripts, recordings, and workspaces under `runs/`.

## Regenerate the analysis

From this directory, with Python 3.10 or newer:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python scripts/analyze.py
```

This recalculates the contrasts and saves the final-score and time-course figures under `results/plots/`. It requires no Claude login or simulator. The layout and scoring checks can also run offline:

```bash
python3 scripts/validate_layout.py
python3 scripts/validate_scoring.py
```

## Set up a local reproduction

The pinned setup targets Apple Silicon macOS. Install Python 3.10 or newer, Node/npm, and Claude Code 2.1.353. Authenticate Claude Code with a Claude subscription in your terminal.

```bash
python3 scripts/bootstrap_tools.py
python3 scripts/fetch_memories.py
python3 scripts/verify_memories.py
python3 scripts/run_experiment.py preflight
```

The bootstrap verifies and installs Clawblox 0.1.5, esbuild 0.28.2, and the shared player asset. The memory fetcher downloads and verifies exactly five files at the pinned dataset revision. The runner removes `ANTHROPIC_API_KEY` and `ANTHROPIC_AUTH_TOKEN` from the Claude child environment.

Run a 90-second smoke check, then review its local artifacts before starting a new batch. This example uses replicate 2 so that the included observations retain their original replicate number.

```bash
python3 scripts/run_experiment.py smoke --condition A --budget-seconds 90

python3 scripts/run_experiment.py batch \
  --replicate 2 \
  --sequence 1 \
  --port 8087 \
  --confirm-after-pilot YES-I-REVIEWED-THE-PILOT
```

The batch uses about 40 minutes of agent time plus startup and shutdown. Keep generated session files, transcripts, action logs, and recordings local. Claude's restricted mode and the wrappers limit the intended tool workflow. The original run also returned a process listing through Claude's shell tool, so the launcher does not provide strong host isolation.

## Sources

- Paper and task definition in §5.1 and Appendix C.8. [*Is This Machine Playing?*](https://machineplaying.org/paper/)
- Original world and simulator source at the inspected commit. The world sources and their modification are accompanied by the [upstream MIT license](LICENSE.clawblox). [Clawblox repository at the pinned commit](https://github.com/nacloos/clawblox/tree/e5547b44adcac9df210b26b8394ed7af0dee8e76)
- Standard initial workspaces and Agent 9's final semantic and episodic memory. The experiment transfers the two memory files and omits the published helper scripts. [Dataset at the pinned revision](https://huggingface.co/datasets/nacloos/machine-playing-paper/tree/a144e9813e9498d807b5d882f55769d6b7608d0d)
