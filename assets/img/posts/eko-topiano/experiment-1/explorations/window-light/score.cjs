const fs = require('node:fs');
const path = require('node:path');

const ticksPerQuarter = 1024;
const eighth = ticksPerQuarter / 2;
const title = 'Window Light';

// Each melody pair gives a pitch and a duration in eighth notes.
const bars = [
  { bass: ['D2', 'A2', 'F3', 'A3'], melody: [['D4', 2], ['F4', 1], ['A4', 1], ['E5', 2], ['D5', 2]] },
  { bass: ['C3', 'G3', 'A3', 'E4'], melody: [['C5', 1], ['A4', 1], ['F4', 2], ['A4', 2], ['G4', 2]] },
  { bass: ['Bb2', 'F3', 'A3', 'D4'], melody: [['Bb4', 2], ['A4', 1], ['G4', 1], ['D5', 2], ['C5', 2]] },
  { bass: ['A2', 'E3', 'G3', 'C#4'], melody: [['G4', 2], ['E4', 1], ['G4', 1], ['C#5', 2], ['A4', 2]] },
  { bass: ['F2', 'C3', 'A3', 'E4'], melody: [['F4', 2], ['A4', 1], ['C5', 1], ['F5', 2], ['E5', 2]] },
  { bass: ['G2', 'D3', 'Bb3', 'F4'], melody: [['D5', 2], ['Bb4', 1], ['A4', 1], ['G4', 2], ['Bb4', 2]] },
  { bass: ['A2', 'E3', 'G3', 'C#4'], melody: [['A4', 2], ['D5', 1], ['E5', 1], ['F5', 2], ['C#5', 2]] },
  { bass: ['D2', 'A2', 'F3', 'D4'], melody: [['D5', 4], ['A4', 2], [null, 2]] },
  { bass: ['F2', 'C3', 'E3', 'A3'], melody: [['A4', 1], ['C5', 1], ['F5', 2], ['G5', 2]] },
  { bass: ['E2', 'B2', 'D3', 'G3'], melody: [['E5', 2], ['C5', 1], ['B4', 1], ['G4', 2]] },
  { bass: ['D2', 'A2', 'F3', 'C4'], melody: [['A4', 1], ['D5', 1], ['F5', 1], ['A5', 1], ['G5', 2]] },
  { bass: ['Bb2', 'F3', 'A3', 'D4'], melody: [['F5', 2], ['D5', 2], ['C5', 2]] },
  { bass: ['G2', 'D3', 'F3', 'Bb3'], melody: [['Bb4', 1], ['D5', 1], ['G5', 2], ['F5', 1], ['E5', 1]] },
  { bass: ['C3', 'G3', 'Bb3', 'E4'], melody: [['E5', 1], ['D5', 1], ['C5', 2], ['G4', 2]] },
  { bass: ['A2', 'E3', 'G3', 'C#4'], melody: [['Bb4', 1], ['C5', 1], ['E5', 1], ['G5', 1], ['C#5', 2]] },
  { bass: ['D2', 'A2', 'E3', 'F3'], melody: [['D5', 3], ['A4', 1], ['E4', 2]] },
  { bass: ['D2', 'A2', 'F3', 'A3'], melody: [['D4', 2], ['F4', 1], ['A4', 1], ['E5', 2], ['F5', 2]] },
  { bass: ['C3', 'G3', 'Bb3', 'E4'], melody: [['E5', 1], ['D5', 1], ['C5', 2], ['A4', 2], ['G4', 2]] },
  { bass: ['Bb2', 'F3', 'A3', 'D4'], melody: [['Bb4', 2], ['A4', 2 / 3], ['G4', 2 / 3], ['F4', 2 / 3], ['D5', 2], ['F5', 2]] },
  { bass: ['A2', 'E3', 'G3', 'C#4'], melody: [['G5', 2], ['E5', 1], ['C#5', 1], ['A4', 2], ['E4', 2]] },
  { bass: ['F2', 'C3', 'A3', 'E4'], melody: [['F4', 1], ['A4', 1], ['E5', 2], ['F5', 2], ['A5', 2]] },
  { bass: ['G2', 'D3', 'F3', 'Bb3'], melody: [['G5', 2], ['F5', 1], ['D5', 1], ['C5', 2], ['Bb4', 2]] },
  { bass: ['A2', 'E3', 'G3', 'C#4'], melody: [['A4', 2], ['D5', 2], ['C#5', 3], ['E5', 1]] },
  { bass: ['D2', 'A2', 'D3', 'F3'], melody: [['D5', 3], ['A4', 2], ['D4', 3]] },
];

const sections = [
  { bar: 1, beats: 4, bpm: 78, minor: true },
  { bar: 9, beats: 3, bpm: 84, minor: false },
  { bar: 17, beats: 4, bpm: 76, minor: true },
  { bar: 23, beats: 4, bpm: 70, minor: true },
  { bar: 24, beats: 4, bpm: 64, minor: true },
];

const phraseDynamics = [
  -3, -1, 1, -2, 1, 3, 5, -5,
  1, -1, 4, 0, 3, 1, 5, -4,
  -1, 1, 3, 1, 8, 4, -2, -8,
];

function midiPitch(pitch) {
  const match = /^([A-G])([b#]?)([0-8])$/.exec(pitch);
  if (!match) throw new Error(`Invalid pitch ${pitch}`);
  const [, letter, accidental, octave] = match;
  const pitchClasses = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const alteration = { '#': 1, b: -1, '': 0 };
  return (Number(octave) + 1) * 12 + pitchClasses[letter] + alteration[accidental];
}

function makeScore() {
  const notes = [];
  const changes = [];
  const barStarts = [];
  let tick = 0;
  let section = sections[0];
  for (const [index, bar] of bars.entries()) {
    const number = index + 1;
    const change = sections.find(section => section.bar === number);
    if (change) {
      changes.push({ ...change, tick, meterChanged: number === 1 || section.beats !== change.beats,
        keyChanged: number === 1 || section.minor !== change.minor });
      section = change;
    }
    barStarts.push({ bar: number, tick, eighths: 2 * section.beats });
    const subdivisions = 2 * section.beats;
    const phraseStrength = phraseDynamics[index];
    let offset = 0;
    for (const [pitch, duration] of bar.melody) {
      const start = tick + Math.round(offset * eighth);
      const end = tick + Math.round((offset + duration) * eighth);
      if (pitch) {
        const midi = midiPitch(pitch);
        const emphasis = offset % 2 === 0 ? 4 : 0;
        const crest = midi >= 76 ? 4 : 0;
        const gap = Math.min(28, Math.round((end - start) * 0.045));
        notes.push({ channel: 0, midi, tick: start, end: end - gap, velocity: 70 + emphasis + crest + phraseStrength });
      }
      offset += duration;
    }
    if (Math.abs(offset - subdivisions) > 1e-8) throw new Error(`Melody has the wrong length in bar ${number}`);

    if (number === bars.length) {
      for (const [part, pitch] of bar.bass.entries()) {
        notes.push({ channel: 1, midi: midiPitch(pitch), tick: tick + part * 24,
          end: tick + subdivisions * eighth - 20, velocity: 55 - part * 3 });
      }
    } else {
      const pattern = section.beats === 3 ? [0, 1, 2, 3, 1, 2] : [0, 1, 2, 3, 1, 2, 3, 2];
      for (const [step, part] of pattern.entries()) {
        const start = tick + step * eighth;
        const strength = (step === 0 ? 58 : (step % 2 ? 49 : 52)) + Math.round(phraseStrength / 2);
        notes.push({ channel: 1, midi: midiPitch(bar.bass[part]), tick: start,
          end: start + Math.round(eighth * 0.83), velocity: strength });
      }
    }
    tick += subdivisions * eighth;
  }
  return { notes, changes, barStarts, endTick: tick };
}

function vlq(value) {
  if (!Number.isInteger(value) || value < 0 || value > 0x0fffffff) throw new Error(`Invalid MIDI delta ${value}`);
  const bytes = [value & 0x7f];
  while ((value >>>= 7) > 0) bytes.unshift((value & 0x7f) | 0x80);
  return bytes;
}

function encodeMidi(score) {
  const label = [...Buffer.from(title, 'ascii')];
  const events = [
    { tick: 0, order: 0, bytes: [0xff, 0x03, ...vlq(label.length), ...label] },
    { tick: 0, order: 0, bytes: [0xc0, 0] },
    { tick: 0, order: 0, bytes: [0xc1, 0] },
  ];
  for (const change of score.changes) {
    const { tick, beats, minor, bpm } = change;
    const us = Math.round(60_000_000 / bpm);
    if (change.meterChanged) events.push({ tick, order: 0, bytes: [0xff, 0x58, 4, beats, 2, 24, 8] });
    if (change.keyChanged) events.push({ tick, order: 0, bytes: [0xff, 0x59, 2, 0xff, Number(minor)] });
    events.push({ tick, order: 0, bytes: [0xff, 0x51, 3, us >>> 16, (us >>> 8) & 255, us & 255] });
  }
  for (const { tick, end, channel, midi, velocity } of score.notes) {
    events.push({ tick, order: 2, bytes: [0x90 | channel, midi, velocity] });
    events.push({ tick: end, order: 1, bytes: [0x80 | channel, midi, 0] });
  }
  events.push({ tick: score.endTick, order: 3, bytes: [0xff, 0x2f, 0] });
  events.sort((a, b) => a.tick - b.tick || a.order - b.order);
  const track = [];
  let previousTick = 0;
  for (const event of events) {
    track.push(...vlq(event.tick - previousTick), ...event.bytes);
    previousTick = event.tick;
  }
  const header = Buffer.from([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 4, 0]);
  const trackHeader = Buffer.alloc(8);
  trackHeader.write('MTrk');
  trackHeader.writeUInt32BE(track.length, 4);
  return Buffer.concat([header, trackHeader, Buffer.from(track)]);
}

if (require.main === module) {
  const score = makeScore();
  const destination = path.join(__dirname, 'window-light.mid');
  fs.writeFileSync(destination, encodeMidi(score));
  process.stdout.write(`${title}: ${bars.length} bars, ${score.notes.length} notes, ${score.endTick} ticks\n`);
}

module.exports = { makeScore, ticksPerQuarter };
