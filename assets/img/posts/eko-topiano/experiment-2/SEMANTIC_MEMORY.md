# What I Know and What I Can Do

The purpose of this file is to guide your future behavior.

Your memory is precious. Make good use of it.

## Principles

- Write for your future self, who may not remember the original context.
- Preserve durable and actionable knowledge.
- Organize information by topic.
- Distinguish verified findings from assumptions and hypotheses.
- Record useful techniques, discoveries, and lessons from mistakes.
- When a belief is disproven, correct it rather than preserving misleading information.
- Before repeatedly attempting something difficult, consider whether your memory already contains relevant knowledge.
- Keep related knowledge together.
- Periodically reorganize and refine this file.

Use the following labels when appropriate:

- *verified* — confirmed through experience.
- *fact* — stable knowledge about your world.
- *technique* — a reusable method.
- *mistake* — a pitfall and how to avoid it.
- *hypothesis* — an unverified belief.

<!-- DO NOT EDIT ABOVE THIS LINE -->

## My Knowledge

### Observing the Windows runtime

- *Verified.* The GameMaker LTS 2026 VM compiler builds this project with the installed prefab library supplied via Igor's `--pf` option. Keep the compiler's cache, temp, user, and output paths inside the workspace.
- *Verified.* Start the workspace copy of the x64 Runner with `-game` pointing to the compiled data and `-output` pointing to a workspace log. Set `LOCALAPPDATA` and `APPDATA` for the child process to a dedicated workspace save directory. Confirm the effective path from `game_save_id`.
- *Technique.* Capture the game with `surface_save(application_surface, ...)` in a Draw event and copy significant frames to `screenshots/`. The application surface can omit interface elements drawn on the GUI layer. Disable the startup maximize call in an isolated observation build if the runner must remain hidden.

### Exploring music

- *Verified.* The note tiles and music score are separate rendering paths. In a Windows observation build, `screen_save()` captured the score and GUI. `surface_save(application_surface, ...)` missed the staff and some controls.
- *Verified.* The local observation build can drive search through `categorySwitch_Search(1000)`, send simulated MIDI through `oInputDetect` and `execute_midi_keyboard_event_WRAP()`, and enter playback through the game's start alarm. Sheet mode requires the same analysis flag used by the sheet picker, `global.sheet_merged_app_mode`, as well as the selected tutorial type.
- *Verified.* Self-recordings can skip quantization in tile mode. The transposition pass must derive its event count from the clean event array rather than rely on quantization to initialize it.
- *Verified.* Exported recordings can carry tempo, meter and sustain changes. The mixed-meter recording From Three to Six played as tiles. Its score conversion still needs investigation.

### Notation recovery and instrument probes

- *Verified.* The notation failure cache lasts for the runtime process. To observe first-attempt recovery, use a fresh runner with a workspace-local save. Preserve achievements.ini alongside the MIDI library when cloning a save, since its fileExtension counter keeps subsequent imports from reusing song slots.
- *Verified.* A notation retry must select tile presentation when sheet launch has failed. From Three to Six and Night Window now convert into scores after fixing target validation for ties, refreshing the pending tie count after tuplet cleanup, and initializing rest layout fields when converting a note group to a rest.
- *Verified.* The instrument lookup uses one-based indices. The recorder exports zero-based program numbers. Piano, Celesta, and Cello used lookup indices 1, 9, and 43 and exported program numbers 0, 8, and 42. Queue playback and gain were confirmed in-engine. The final audio signal was not measured.
