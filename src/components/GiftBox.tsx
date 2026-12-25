import { Confetti } from './Festive';

type GiftBoxProps = {
  /** How many times it has been shaken so far. */
  shakes: number;
  isOpening: boolean;
  onTap: () => void;
};

/**
 * The wrapped present. Each tap shakes it harder and loosens the lid; once
 * `isOpening` is set the lid flies off in a burst of confetti (see index.css).
 */
export function GiftBox({ shakes, isOpening, onTap }: GiftBoxProps) {
  return (
    <button
      type="button"
      className={`giftbox giftbox--shake-${shakes}${isOpening ? ' is-opening' : ''}`}
      onClick={onTap}
      aria-disabled={isOpening}
      aria-label="Shake your present to open it"
    >
      <span className="giftbox__rays" aria-hidden="true" />
      <span className="giftbox__inner" aria-hidden="true">
        <span className="giftbox__glow" />
        <span className="giftbox__body" />
        <span className="giftbox__lid">
          <svg className="giftbox__bow" viewBox="0 0 140 70">
            <path d="M70 58C40 66 8 56 10 30S52 8 70 52Z" />
            <path d="M70 58C100 66 132 56 130 30S88 8 70 52Z" />
            <path d="M70 58C52 54 34 46 34 36M70 58C88 54 106 46 106 36" fill="none" />
            <rect x="56" y="40" width="28" height="27" rx="8" />
          </svg>
        </span>
      </span>
      {isOpening && <Confetti />}
    </button>
  );
}

export default GiftBox;
