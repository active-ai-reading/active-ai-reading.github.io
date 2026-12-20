(() => {
  const { bars, duration, notes } = practiceScore;
  const { barAt, loopBounds, makeEvents, schedule, scorePosition } = practiceTransport;
  const events = makeEvents(practiceScore);
  const byId = id => document.getElementById(id);
  const play = byId('play');
  const restart = byId('restart');
  const speed = byId('speed');
  const position = byId('position');
  const positionLabel = byId('position-label');
  const help = byId('help');
  const caption = 'Practice playback uses a synthesized piano tone.';
  const parts = Object.fromEntries(['right', 'left', 'click'].map(hand => [hand, byId(hand)]));
  const countIn = byId('count-in');
  const repeat = byId('repeat');
  const first = byId('loop-first');
  const last = byId('loop-last');
  const zoom = byId('zoom');
  const entries = byId('entries');
  const sectionButtons = [...document.querySelectorAll('[data-bar]')];
  const roll = byId('roll');
  const brush = roll.getContext('2d');
  const voices = new Set();
  const minPitch = 35;
  const maxPitch = 85;
  const lookAheadSeconds = 0.34;
  const color = { left: '#315e69', right: '#9e3f29' };
  let audio, outputs, waveform, playback;
  let current = 0;
  let frame = 0;
  let timer = 0;
  let starting = false;
  let width;
  let height;

  position.max = duration;
  for (const bar of bars) {
    first.add(new Option(bar.bar, bar.bar));
    last.add(new Option(bar.bar, bar.bar));
  }
  last.value = bars.length;

  function currentLoop() {
    return repeat.checked ? loopBounds(bars, Number(first.value), Number(last.value)) : null;
  }

  function fitToLoop(value, loop) {
    return loop && (value < loop.start || value >= loop.end) ? loop.start : value;
  }

  function formatTime(value) {
    return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
  }

  function plot() {
    return { x: width < 480 ? 35 : 50, y: 16, right: width - 15, bottom: height - 28 };
  }

  function viewRange() {
    return (zoom.checked && currentLoop()) || { start: 0, end: duration };
  }

  function redraw(time) {
    if (!brush || !width) return;
    const { x, y, right, bottom } = plot();
    const view = viewRange();
    const xAt = value => x + (right - x) * (value - view.start) / (view.end - view.start);
    const yAt = midi => bottom - (bottom - y) * (midi - minPitch) / (maxPitch - minPitch);
    brush.clearRect(0, 0, width, height);
    const backgrounds = ['#e9f0ea', '#f5eade', '#e9f0ea'];
    for (const [index, start] of [0, 8, 16].entries()) {
      const regionStart = Math.max(view.start, bars[start].start);
      const end = Math.min(view.end, bars[start + 7].end);
      if (regionStart >= end) continue;
      brush.fillStyle = backgrounds[index];
      brush.fillRect(xAt(regionStart), y, xAt(end) - xAt(regionStart), bottom - y);
    }
    const loop = currentLoop();
    if (loop) {
      brush.fillStyle = '#102e4016';
      brush.fillRect(xAt(loop.start), y, xAt(loop.end) - xAt(loop.start), bottom - y);
      brush.strokeStyle = '#547569';
      brush.strokeRect(xAt(loop.start) + 0.5, y + 0.5, xAt(loop.end) - xAt(loop.start) - 1, bottom - y - 1);
    }
    brush.font = '12px system-ui, sans-serif';
    brush.textBaseline = 'middle';
    for (let midi = 36; midi <= 84; midi += 12) {
      const h = yAt(midi);
      brush.fillStyle = '#b9c8c0';
      brush.fillRect(x, h, right - x, 1);
      brush.fillStyle = '#4f635e';
      brush.fillText(`C${midi / 12 - 1}`, x - 26, h);
    }
    for (const bar of bars) {
      if (bar.start < view.start || bar.start >= view.end) continue;
      const barX = xAt(bar.start);
      const sectionStart = [1, 9, 17].includes(bar.bar);
      brush.fillStyle = sectionStart ? '#a4b4aa' : '#c9d1c7';
      brush.fillRect(barX, y, 1, bottom - y);
      const barWidth = xAt(bar.end) - barX;
      if (zoom.checked && loop && barWidth > 130) {
        for (const [index, beat] of bar.pulses.slice(1).entries()) {
          brush.fillStyle = '#aebdb5';
          brush.fillRect(xAt(beat), y, 1, bottom - y);
          if (barWidth > 260) {
            brush.fillStyle = '#4f635e';
            brush.fillText(`Beat ${index + 2}`, xAt(beat) + 4, bottom + 13);
          }
        }
      }
      if (sectionStart || (zoom.checked && loop && barWidth > 26)
          || (width >= 520 && [5, 13, 21, 24].includes(bar.bar))) {
        brush.fillStyle = '#4f635e';
        brush.fillText(bar.bar, barX + 3, bottom + 13);
      }
    }
    for (const note of notes) {
      if (note.start >= view.end || note.end <= view.start) continue;
      const active = time >= note.start && time < note.end;
      brush.globalAlpha = parts[note.hand].checked ? 1 : 0.19;
      brush.fillStyle = color[note.hand];
      const startX = xAt(Math.max(note.start, view.start));
      const thickness = active ? 6 : 3.5;
      brush.fillRect(startX, yAt(note.midi) - thickness / 2,
        Math.max(1, xAt(Math.min(note.end, view.end)) - startX - 0.5), thickness);
      if (entries.checked && note.independent && note.start >= view.start) {
        brush.globalAlpha = 1;
        brush.strokeStyle = '#7a2b1e';
        brush.strokeRect(startX - 2, yAt(note.midi) - 5.5, 4, 11);
      }
    }
    brush.globalAlpha = 1;
    brush.fillStyle = '#274347';
    brush.fillRect(xAt(time), y - 3, 1.5, bottom - y + 6);
  }

  function present() {
    const bar = barAt(bars, current);
    position.value = current;
    position.setAttribute('aria-valuetext', `Bar ${bar.bar}, ${formatTime(current)}`);
    const label = `Bar ${bar.bar} · ${formatTime(current)}`;
    if (positionLabel.value !== label) positionLabel.value = label;
    zoom.disabled = !repeat.checked;
    for (const button of sectionButtons) {
      const section = bar.bar <= 8 ? 1 : bar.bar <= 16 ? 9 : 17;
      button.setAttribute('aria-current', String(Number(button.dataset.bar) === section));
    }
    redraw(current);
  }

  function resize() {
    width = roll.clientWidth;
    height = roll.clientHeight;
    const dpi = window.devicePixelRatio || 1;
    roll.width = Math.round(width * dpi);
    roll.height = Math.round(height * dpi);
    brush?.setTransform(dpi, 0, 0, dpi, 0, 0);
    redraw(current);
  }

  function makeAudio() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw new Error('AudioContext unavailable');
    audio = new Audio();
    const master = audio.createGain();
    master.gain.value = 0.42;
    master.connect(audio.destination);
    outputs = {};
    for (const hand of ['right', 'left', 'click', 'count']) {
      const output = audio.createGain();
      output.gain.value = hand === 'count' || parts[hand].checked ? 1 : 0;
      output.connect(master);
      outputs[hand] = output;
    }
    waveform = audio.createPeriodicWave(
      new Float32Array(6),
      Float32Array.of(0, 1, 0.28, 0.18, 0.07, 0.03));
  }

  function sound(event, start, length) {
    const voice = audio.createOscillator();
    const envelope = audio.createGain();
    const percussion = event.hand === 'click' || event.hand === 'count';
    const attack = percussion ? 0.002 : 0.007;
    const release = percussion ? 0.025 : 0.07;
    const level = (event.hand === 'left' ? 0.19 : 0.25) * (event.velocity / 100) ** 1.5;
    const finish = start + Math.max(attack, length);
    voice.frequency.value = 440 * 2 ** ((event.midi - 69) / 12);
    if (!percussion) voice.setPeriodicWave(waveform);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(level, start + attack);
    envelope.gain.exponentialRampToValueAtTime(level * 0.55, finish);
    envelope.gain.exponentialRampToValueAtTime(0.0001, finish + release);
    voice.connect(envelope);
    envelope.connect(outputs[event.hand]);
    const active = { voice, gain: envelope.gain, start, end: finish + release };
    voices.add(active);
    voice.onended = () => {
      voices.delete(active);
      voice.disconnect();
      envelope.disconnect();
    };
    voice.start(start);
    voice.stop(active.end);
  }

  function pump() {
    if (!playback) return;
    const { anchor, origin, rate, loop } = playback;
    const elapsed = (audio.currentTime - anchor) * rate;
    const from = Math.max(0, elapsed - 0.015, playback.next);
    const to = (audio.currentTime + lookAheadSeconds - anchor) * rate;
    if (to <= from) return;
    for (const event of schedule(events, origin, from, to, duration, loop)) {
      const start = Math.max(audio.currentTime + 0.003, anchor + event.when / rate);
      sound(event, start, event.length / rate);
    }
    playback.next = to;
  }

  function halt(tail = false) {
    playback = null;
    clearInterval(timer);
    cancelAnimationFrame(frame);
    play.textContent = 'Play';
    showHelp(caption);
    if (tail || !audio) return;
    const now = audio.currentTime;
    for (const entry of voices) {
      if (entry.end <= now) continue;
      if (entry.start <= now && typeof entry.gain.cancelAndHoldAtTime === 'function') {
        entry.gain.cancelAndHoldAtTime(now);
        entry.gain.linearRampToValueAtTime(0, now + 0.012);
        entry.voice.stop(now + 0.013);
      } else {
        entry.voice.stop(now);
      }
    }
  }

  function tick() {
    if (!playback) return;
    current = readPosition();
    const countdown = playback.countdown;
    if (countdown && audio.currentTime < playback.anchor) {
      const elapsed = Math.max(0, audio.currentTime - countdown.firstBeat);
      showHelp(`Count-in ${Math.floor(elapsed / countdown.beatLength) + 1} of ${countdown.beats}`);
    } else {
      showHelp(caption);
    }
    if (!playback.loop && current >= duration) halt(true);
    present();
    if (playback) frame = requestAnimationFrame(tick);
  }

  function readPosition() {
    const { anchor, origin, rate, loop } = playback;
    return scorePosition(origin, (audio.currentTime - anchor) * rate, duration, loop);
  }

  function showHelp(text) {
    if (help.textContent !== text) help.textContent = text;
  }

  function start(withCountIn = false) {
    const loop = currentLoop();
    current = fitToLoop(current >= duration ? 0 : current, loop);
    const rate = Number(speed.value);
    let anchor = audio.currentTime + 0.045;
    let countdown;
    if (withCountIn) {
      const bar = barAt(bars, current);
      const beatLength = (bar.end - bar.start) / (bar.beats * rate);
      countdown = { firstBeat: anchor, beats: bar.beats, beatLength };
      for (let beat = 0; beat < bar.beats; beat++) {
        sound({ hand: 'count', midi: beat === 0 ? 84 : 76, velocity: 54 }, anchor + beat * beatLength, 0.04);
      }
      anchor += bar.beats * beatLength;
    }
    playback = { anchor, origin: current, rate, loop, countdown, next: 0 };
    play.textContent = 'Pause';
    pump();
    timer = setInterval(pump, 35);
    tick();
  }

  async function toggle() {
    if (playback) {
      current = readPosition();
      halt();
      present();
      return;
    }
    if (starting) return;
    starting = true;
    try {
      if (!audio) makeAudio();
      await audio.resume();
      showHelp(caption);
      start(countIn.checked);
    } catch {
      showHelp('Audio could not start. The score and downloads are available.');
    } finally {
      starting = false;
    }
  }

  function seek(time, leaveLoop = false) {
    const playing = Boolean(playback);
    const counting = playing && playback.countdown && audio.currentTime < playback.anchor;
    if (playing) halt();
    const loop = currentLoop();
    if (leaveLoop && loop && (time < loop.start || time >= loop.end)) repeat.checked = false;
    current = fitToLoop(Math.max(0, Math.min(duration, time)), currentLoop());
    if (playing && current < duration) start(Boolean(counting && countIn.checked));
    else present();
  }

  function reconfigure() {
    if (playback) current = readPosition();
    seek(current);
  }

  play.addEventListener('click', toggle);
  restart.addEventListener('click', () => seek(currentLoop()?.start ?? 0));
  position.addEventListener('input', () => seek(Number(position.value), true));
  speed.addEventListener('change', reconfigure);
  repeat.addEventListener('change', reconfigure);
  countIn.addEventListener('change', () => {
    if (!countIn.checked && playback?.countdown && audio.currentTime < playback.anchor) reconfigure();
  });
  entries.addEventListener('change', () => redraw(current));
  zoom.addEventListener('change', () => redraw(current));
  for (const [hand, input] of Object.entries(parts)) {
    input.addEventListener('change', () => {
      if (outputs) {
        const gain = outputs[hand].gain;
        gain.cancelScheduledValues(audio.currentTime);
        gain.setTargetAtTime(input.checked ? 1 : 0, audio.currentTime, 0.011);
      }
      redraw(current);
    });
  }
  first.addEventListener('change', () => {
    if (Number(first.value) > Number(last.value)) last.value = first.value;
    reconfigure();
  });
  last.addEventListener('change', () => {
    if (Number(last.value) < Number(first.value)) first.value = last.value;
    reconfigure();
  });
  for (const button of sectionButtons) {
    button.addEventListener('click', () => {
      seek(bars[Number(button.dataset.bar) - 1].start, true);
    });
  }
  roll.addEventListener('click', event => {
    const { x, right } = plot();
    const view = viewRange();
    const fraction = (event.clientX - roll.getBoundingClientRect().left - x) / (right - x);
    seek(view.start + (view.end - view.start) * fraction, true);
  });
  new ResizeObserver(resize).observe(roll);
  resize();
  present();
})();
