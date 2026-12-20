const practiceTransport = (() => {
  function barAt(bars, position) {
    return bars.findLast(bar => bar.start <= position) ?? bars[0];
  }

  function loopBounds(bars, first, last) {
    return { start: bars[first - 1].start, end: bars[last - 1].end };
  }

  function makeEvents(score) {
    const pulses = score.bars.flatMap(bar => bar.pulses.map((start, index) => ({
      start, end: start + 0.04, hand: 'click', midi: index === 0 ? 84 : 76, velocity: 54,
    })));
    return [...score.notes, ...pulses].sort((a, b) => a.start - b.start);
  }

  function scorePosition(origin, elapsed, end, loop) {
    const position = origin + Math.max(0, elapsed);
    if (!loop) return Math.min(end, position);
    if (position < loop.end) return position;
    return loop.start + (position - loop.end) % (loop.end - loop.start);
  }

  function schedule(events, origin, from, to, end, loop) {
    const result = [];
    const boundary = loop ? loop.end : end;
    const initialSpan = boundary - origin;
    if (from >= to) return result;

    function appendPass(sectionStart, offset) {
      for (const event of events) {
        if (event.start < sectionStart || event.start >= boundary) continue;
        const start = offset + (event.start - sectionStart);
        if (start < from || start >= to) continue;
        result.push({ ...event, when: start, length: Math.min(event.end, boundary) - event.start });
      }
    }

    if (from < initialSpan) appendPass(origin, 0);
    if (!loop || to <= initialSpan) return result;

    const span = loop.end - loop.start;
    // Compute each pass from its index so query boundaries never change an event's time.
    const firstCycle = Math.max(0, Math.floor((from - initialSpan) / span) - 1);
    for (let cycle = firstCycle; ; cycle++) {
      const offset = initialSpan + cycle * span;
      if (offset >= to) break;
      appendPass(loop.start, offset);
    }
    return result;
  }

  return { barAt, loopBounds, makeEvents, scorePosition, schedule };
})();

if (typeof module !== 'undefined') module.exports = practiceTransport;
