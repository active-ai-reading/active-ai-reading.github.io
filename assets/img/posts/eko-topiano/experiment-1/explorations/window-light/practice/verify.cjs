const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loopBounds, makeEvents, schedule, scorePosition } = require('./transport.js');

const data = fs.readFileSync(path.join(__dirname, 'score-data.js'), 'utf8');
const score = vm.runInNewContext(data + '\npracticeScore');
const events = makeEvents(score);
assert.equal(score.bars.length, 24);
assert.equal(score.notes.filter(note => note.independent).length, 4);
assert.equal(events.filter(event => event.hand === 'click').length, 88);

function identity(event) {
  return [event.hand, event.midi, event.when, event.length].join(':');
}

// Exercise the exact barline boundaries as well as regular timer windows.
for (const first of score.bars) {
  for (const last of score.bars.slice(first.bar - 1)) {
    const loop = loopBounds(score.bars, first.bar, last.bar);
    const span = loop.end - loop.start;
    const origin = loop.start + span / 7;
    const firstPass = loop.end - origin;
    const end = firstPass + span * 9;
    const full = schedule(events, origin, 0, end, score.duration, loop);
    const windows = new Set([0, firstPass, end]);
    for (let cycle = 1; cycle < 9; cycle++) windows.add(firstPass + cycle * span);
    for (let edge = 0.127; edge < end; edge += 0.127) windows.add(edge);
    const cuts = [...windows].sort((a, b) => a - b);
    const pieces = cuts.slice(1).flatMap((to, index) =>
      schedule(events, origin, cuts[index], to, score.duration, loop));
    assert.deepEqual(pieces.map(identity), full.map(identity), `Fragmented loop ${first.bar}–${last.bar}`);
    const initialEvents = events.filter(event => event.start >= origin && event.start < loop.end).length;
    const recurringEvents = events.filter(event => event.start >= loop.start && event.start < loop.end).length;
    assert.equal(full.length, initialEvents + 9 * recurringEvents);
    assert.ok(full.every(event => event.length > 0 && event.start + event.length <= loop.end + 1e-10));
    assert.ok(Math.abs(scorePosition(origin, firstPass + 3.25 * span, score.duration, loop)
      - (loop.start + 0.25 * span)) < 1e-9);
  }
}
assert.equal(schedule(events, 0, 0, score.duration, score.duration, null).length, events.length);
console.log('Verified full playback, count of metronome beats, and all 300 repeat ranges.');
