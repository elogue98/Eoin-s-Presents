import type { CSSProperties } from 'react';

/** Repeatable pseudo-random number in [0, 1), so rendering stays pure. */
function noise(seed: number) {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

const COLOURS = ['var(--red)', 'var(--yellow)', 'var(--cream)', '#35b27f', 'var(--crema)'];

const FLAKES = Array.from({ length: 36 }, (_, i) => {
  const size = 4 + noise(i + 1) * 8;
  const duration = 7 + noise(i + 50) * 9;
  return {
    left: `${noise(i + 100) * 100}%`,
    width: size,
    height: size,
    animationDuration: `${duration}s`,
    animationDelay: `${-noise(i + 150) * duration}s`,
    '--drift': `${noise(i + 200) * 90 - 45}px`,
  } as CSSProperties;
});

const PIECES = Array.from({ length: 56 }, (_, i) => {
  const angle = -Math.PI / 2 + (noise(i + 300) - 0.5) * Math.PI * 1.3;
  const distance = 170 + noise(i + 400) * 330;
  return {
    shape: ['star', 'dot', 'strip'][i % 3],
    style: {
      background: COLOURS[i % COLOURS.length],
      animationDelay: `${noise(i + 500) * 120}ms`,
      '--x': `${Math.cos(angle) * distance}px`,
      '--y': `${Math.sin(angle) * distance}px`,
      '--spin': `${noise(i + 600) * 1080 - 540}deg`,
    } as CSSProperties,
  };
});

/** Fairy lights, falling snow and a snowy hill, behind everything. */
export function NightScene() {
  return (
    <div className="night" aria-hidden="true">
      <div className="night__hill night__hill--back" />
      <div className="night__hill" />
      {FLAKES.map((style, i) => (
        <span className="night__flake" style={style} key={i} />
      ))}
      <div className="lights">
        {Array.from({ length: 13 }, (_, i) => (
          <span className="lights__bulb" key={i} />
        ))}
      </div>
    </div>
  );
}

export function Confetti() {
  return (
    <span className="confetti" aria-hidden="true">
      {PIECES.map((piece, i) => (
        <span className={`confetti__piece confetti__piece--${piece.shape}`} style={piece.style} key={i} />
      ))}
    </span>
  );
}
