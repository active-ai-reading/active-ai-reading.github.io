const fs = require('node:fs');
const path = require('node:path');
const { makeScore, ticksPerQuarter } = require('./score.cjs');

const sampleRate = 32000;
const sourceDirectory = path.resolve(__dirname, '../../datafiles/Sounds/p1_piano');

function readSample(filename) {
  const data = fs.readFileSync(filename);
  if (data.toString('ascii', 0, 4) !== 'RIFF' || data.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error(`Expected a WAV file at ${filename}`);
  }
  let rate, format, channels, bits, audio, loop;
  for (let offset = 12; offset + 8 <= data.length;) {
    const chunk = data.toString('ascii', offset, offset + 4);
    const length = data.readUInt32LE(offset + 4);
    const start = offset + 8;
    if (start + length > data.length) throw new Error(`Truncated ${chunk} chunk in ${filename}`);
    if (chunk === 'fmt ') {
      format = data.readUInt16LE(start);
      channels = data.readUInt16LE(start + 2);
      rate = data.readUInt32LE(start + 4);
      bits = data.readUInt16LE(start + 14);
    } else if (chunk === 'smpl' && length >= 60 && data.readUInt32LE(start + 28) > 0) {
      loop = { start: data.readUInt32LE(start + 44), end: data.readUInt32LE(start + 48) };
    } else if (chunk === 'data') {
      audio = data.subarray(start, start + length);
    }
    offset = start + length + (length % 2);
  }
  if (format !== 1 || channels !== 1 || bits !== 16 || !audio || !loop
      || loop.start >= loop.end || loop.end >= audio.length / 2) {
    throw new Error(`Expected mono 16-bit PCM with valid loop points in ${filename}`);
  }
  const pcm = new Float32Array(audio.length / 2);
  for (let i = 0; i < pcm.length; i++) pcm[i] = audio.readInt16LE(i * 2) / 32768;
  return { pcm, rate, loop };
}

function loadBank() {
  return fs.readdirSync(sourceDirectory)
    .map(filename => ({ filename, match: /^piano_(\d+)\.wav$/i.exec(filename) }))
    .filter(entry => entry.match)
    .map(({ filename, match }) => ({
      midi: Number(match[1]),
      ...readSample(path.join(sourceDirectory, filename)),
    }))
    .sort((a, b) => a.midi - b.midi);
}

function makeTempoMap(changes) {
  const map = [];
  let position = 0;
  let previousTick = 0;
  let secondsPerTick = 0;
  for (const change of changes) {
    position += (change.tick - previousTick) * secondsPerTick;
    secondsPerTick = Math.round(60_000_000 / change.bpm) / (1_000_000 * ticksPerQuarter);
    map.push({ tick: change.tick, position, secondsPerTick });
    previousTick = change.tick;
  }
  return tick => {
    const change = map.findLast(point => point.tick <= tick);
    return change.position + (tick - change.tick) * change.secondsPerTick;
  };
}

function interpolate(pcm, cursor) {
  const index = Math.floor(cursor);
  const fraction = cursor - index;
  return pcm[index] + ((pcm[index + 1] ?? pcm[index]) - pcm[index]) * fraction;
}

function mixNote(note, bank, secondsAt, left, right) {
  const sample = bank.reduce((closest, next) =>
    Math.abs(next.midi - note.midi) < Math.abs(closest.midi - note.midi) ? next : closest);
  const start = Math.round(secondsAt(note.tick) * sampleRate);
  const end = Math.round(secondsAt(note.end) * sampleRate);
  const release = Math.round((note.channel === 0 ? 0.23 : 0.19) * sampleRate);
  const attack = Math.round(0.003 * sampleRate);
  const rate = sample.rate / sampleRate * 2 ** ((note.midi - sample.midi) / 12);
  const pan = note.channel === 0 ? 0.15 : -0.2;
  const loudness = 0.45 * (note.velocity / 100) ** 1.65;
  const leftGain = loudness * Math.sqrt((1 - pan) / 2);
  const rightGain = loudness * Math.sqrt((1 + pan) / 2);
  const cf = Math.min(96, Math.floor((sample.loop.end - sample.loop.start) / 4));
  const wrap = sample.loop.end + 1;
  const fadeStart = wrap - cf;
  let cursor = 0;

  for (let frame = start; frame < Math.min(end + release, left.length); frame++) {
    let value = interpolate(sample.pcm, cursor);
    if (cursor >= fadeStart) {
      const offset = cursor - fadeStart;
      const weight = offset / cf;
      value = value * (1 - weight) + interpolate(sample.pcm, sample.loop.start + offset) * weight;
    }
    const t = (frame - start) / sampleRate;
    const fadeIn = Math.min(1, (frame - start) / attack);
    const fadeOut = frame < end ? 1 : (1 - (frame - end) / release) ** 2;
    const decay = Math.exp(-t * (0.64 + (note.midi - 36) / 110));
    const output = value * fadeIn * fadeOut * decay;
    left[frame] += output * leftGain;
    right[frame] += output * rightGain;
    cursor += rate;
    if (cursor >= wrap) cursor += sample.loop.start + cf - wrap;
  }
}

function addRoom(left, right) {
  const taps = [
    { frames: Math.round(sampleRate * 0.034), gain: 0.105, cross: true },
    { frames: Math.round(sampleRate * 0.061), gain: 0.072, cross: false },
    { frames: Math.round(sampleRate * 0.103), gain: 0.040, cross: true },
    { frames: Math.round(sampleRate * 0.168), gain: 0.022, cross: false },
  ];
  for (let frame = left.length - 1; frame >= taps[0].frames; frame--) {
    for (const tap of taps) {
      const source = frame - tap.frames;
      if (source < 0) continue;
      left[frame] += (tap.cross ? right[source] : left[source]) * tap.gain;
      right[frame] += (tap.cross ? left[source] : right[source]) * tap.gain;
    }
  }
}

function encodeWave(left, right) {
  const bytes = 4 * left.length;
  const wave = Buffer.alloc(44 + bytes);
  wave.write('RIFF', 0);
  wave.writeUInt32LE(36 + bytes, 4);
  wave.write('WAVEfmt ', 8);
  wave.writeUInt32LE(16, 16);
  wave.writeUInt16LE(1, 20);
  wave.writeUInt16LE(2, 22);
  wave.writeUInt32LE(sampleRate, 24);
  wave.writeUInt32LE(sampleRate * 4, 28);
  wave.writeUInt16LE(4, 32);
  wave.writeUInt16LE(16, 34);
  wave.write('data', 36);
  wave.writeUInt32LE(bytes, 40);

  let peak = 0;
  for (let i = 0; i < left.length; i++) peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  if (!Number.isFinite(peak) || peak <= 0) throw new Error('The render has no valid audio');
  const gain = Math.min(3, 0.78 / peak);
  for (let i = 0; i < left.length; i++) {
    wave.writeInt16LE(Math.round(left[i] * gain * 32767), 44 + 4 * i);
    wave.writeInt16LE(Math.round(right[i] * gain * 32767), 46 + 4 * i);
  }
  return { wave, peak: peak * gain };
}

const score = makeScore();
const secondsAt = makeTempoMap(score.changes);
const frames = Math.ceil((secondsAt(score.endTick) + 0.65) * sampleRate);
const left = new Float32Array(frames);
const right = new Float32Array(frames);
const bank = loadBank();
for (const note of score.notes) mixNote(note, bank, secondsAt, left, right);
addRoom(left, right);
const { wave, peak } = encodeWave(left, right);
fs.writeFileSync(path.join(__dirname, 'window-light.wav'), wave);
process.stdout.write(`Stereo preview: ${(frames / sampleRate).toFixed(2)} s, peak ${(20 * Math.log10(peak)).toFixed(1)} dBFS\n`);
