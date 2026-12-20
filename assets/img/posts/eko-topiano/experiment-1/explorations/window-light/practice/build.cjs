const fs = require('node:fs');
const path = require('node:path');
const { makeScore, ticksPerQuarter } = require('../score.cjs');

const score = makeScore();
const tempoMap = [];
let seconds = 0;
let previousTick = 0;
let secondsPerTick = 0;
for (const change of score.changes) {
  seconds += (change.tick - previousTick) * secondsPerTick;
  secondsPerTick = Math.round(60_000_000 / change.bpm) / (1_000_000 * ticksPerQuarter);
  tempoMap.push({ tick: change.tick, seconds, secondsPerTick, bpm: change.bpm });
  previousTick = change.tick;
}

function timeAt(tick) {
  const tempo = tempoMap.findLast(change => change.tick <= tick);
  return tempo.seconds + (tick - tempo.tick) * tempo.secondsPerTick;
}

const bars = score.barStarts.map(({ bar, tick, eighths }) => ({
  bar,
  start: timeAt(tick),
  end: timeAt(tick + eighths * ticksPerQuarter / 2),
  beats: eighths / 2,
  bpm: tempoMap.findLast(change => change.tick <= tick).bpm,
  pulses: Array.from({ length: eighths / 2 }, (_, beat) => timeAt(tick + beat * ticksPerQuarter)),
}));
const leftOnsets = new Set(score.notes.filter(note => note.channel === 1).map(note => note.tick));
const notes = score.notes.map(({ channel, midi, tick, end, velocity }) => ({
  hand: channel === 0 ? 'right' : 'left',
  midi,
  start: timeAt(tick),
  end: timeAt(end),
  velocity,
  independent: channel === 0 && !leftOnsets.has(tick),
})).sort((a, b) => a.start - b.start || a.midi - b.midi);
const data = { bars, notes, duration: timeAt(score.endTick) };
fs.writeFileSync(path.join(__dirname, 'score-data.js'), `const practiceScore = ${JSON.stringify(data)};\n`);
