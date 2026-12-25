/** Small synthesised music-box and sleigh-bell sounds, so there is no audio file to load. */

let context: AudioContext | undefined;
let output: AudioNode | undefined;

/** Everything goes through a soft echo, which gives the notes some room. */
function createOutput(ctx: AudioContext): AudioNode {
  const input = ctx.createGain();
  const echo = ctx.createDelay();
  const echoTone = ctx.createBiquadFilter();
  const echoLevel = ctx.createGain();
  echo.delayTime.value = 0.21;
  echoTone.type = 'lowpass';
  echoTone.frequency.value = 2200;
  echoLevel.gain.value = 0.28;
  input.connect(ctx.destination);
  input.connect(echo).connect(echoTone).connect(echoLevel).connect(ctx.destination);
  echoLevel.connect(echo);
  return input;
}

/** A warm music-box note: soft attack, long ring, gentle octave overtones. */
function chime(ctx: AudioContext, out: AudioNode, frequency: number, start: number, volume: number) {
  for (const [ratio, level, ring] of [
    [1, 1, 1.3],
    [2, 0.22, 0.7],
    [4, 0.06, 0.3],
  ]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = frequency * ratio;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume * level, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + ring);
    osc.connect(gain).connect(out);
    osc.start(start);
    osc.stop(start + ring);
  }
}

/** One soft "tsh" of sleigh bells: a short puff of high, filtered noise. */
function sleighBell(ctx: AudioContext, out: AudioNode, start: number, volume: number) {
  const length = 0.14;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  noise.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = 7000;
  filter.Q.value = 3;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  noise.connect(filter).connect(gain).connect(out);
  noise.start(start);
}

const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const F5 = 698.46;
const G5 = 783.99;
const C6 = 1046.5;
const E6 = 1318.5;

/** A rising run of notes per shake, so the second sounds closer to opening. */
const SHAKE_RUNS = [
  [C5, E5, G5],
  [E5, G5, C6, E6],
];

type Tune = [note: number, beat: number][];

/** The part of the "Jingle Bells" chorus that is played twice (beats 0 to 24). */
const VERSE: Tune = [
  // Jingle bells, jingle bells
  [E5, 0],
  [E5, 1],
  [E5, 2],
  [E5, 4],
  [E5, 5],
  [E5, 6],
  // Jingle all the way
  [E5, 8],
  [G5, 9],
  [C5, 10],
  [D5, 11.5],
  [E5, 12],
  // Oh what fun it is to ride in a
  [F5, 16],
  [F5, 17],
  [F5, 18],
  [F5, 19.5],
  [F5, 20],
  [E5, 21],
  [E5, 22],
  [E5, 23],
  [E5, 23.5],
];

/** The whole chorus: 16 bars, about 12 seconds. */
const CHORUS: Tune = [
  ...VERSE,
  // One-horse open sleigh, hey!
  [E5, 24],
  [D5, 25],
  [D5, 26],
  [E5, 27],
  [D5, 28],
  [G5, 30],
  ...VERSE.map(([note, beat]): Tune[number] => [note, beat + 32]),
  // One-horse open sleigh!
  [G5, 56],
  [G5, 57],
  [F5, 58],
  [D5, 59],
  [C5, 60],
  [E5, 60],
  [C6, 60],
];

function play(notes: (ctx: AudioContext, out: AudioNode, now: number) => void) {
  try {
    context ??= new AudioContext();
    output ??= createOutput(context);
    void context.resume();
    notes(context, output, context.currentTime + 0.02);
  } catch {
    // Sound is a bonus; the present still opens without it.
  }
}

/* Both must be called from a tap or key press; browsers block audio otherwise. */

export function playShake(shake: number) {
  const run = SHAKE_RUNS[Math.min(shake, SHAKE_RUNS.length) - 1];
  play((ctx, out, now) => {
    run.forEach((note, i) => chime(ctx, out, note, now + i * 0.1, 0.1));
    for (let i = 0; i < 4; i++) sleighBell(ctx, out, now + i * 0.125, i % 2 ? 0.05 : 0.09);
  });
}

export function playJingleBells() {
  const beat = 0.19;
  play((ctx, out, now) => {
    for (const [note, at] of CHORUS) chime(ctx, out, note, now + at * beat, 0.13);
    for (let i = 0; i <= 60; i += 2) sleighBell(ctx, out, now + i * beat, 0.06);
  });
}
