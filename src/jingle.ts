/** Tiny synthesised sleigh-bell sounds, so there is no audio file to load. */

let context: AudioContext | undefined;

function bell(ctx: AudioContext, frequency: number, start: number, volume: number) {
  // A fundamental plus an inharmonic overtone reads as a small bell.
  for (const [ratio, level] of [
    [1, 1],
    [2.76, 0.35],
  ]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = frequency * ratio;
    gain.gain.setValueAtTime(volume * level, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.5);
  }
}

/** [frequency, beat] pairs. */
const RATTLE = [
  [1568, 0],
  [2093, 0.6],
  [1760, 1.2],
];
const E5 = 659.25;
const JINGLE_BELLS = [
  [E5, 0],
  [E5, 1],
  [E5, 2],
  [E5, 4],
  [E5, 5],
  [E5, 6],
  [E5, 8],
  [783.99, 9],
  [523.25, 10],
  [587.33, 11.5],
  [E5, 12],
];

/** Must be called from a tap or key press; browsers block audio otherwise. */
export function playBells(tune: 'rattle' | 'jingle') {
  try {
    context ??= new AudioContext();
    void context.resume();
    const [notes, beat, volume] =
      tune === 'rattle' ? ([RATTLE, 0.12, 0.05] as const) : ([JINGLE_BELLS, 0.19, 0.09] as const);
    const now = context.currentTime + 0.02;
    for (const [frequency, at] of notes) bell(context, frequency, now + at * beat, volume);
  } catch {
    // Sound is a bonus; the present still opens without it.
  }
}
