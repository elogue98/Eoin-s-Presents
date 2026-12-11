import { useId } from 'react';

type GiftBoxProps = {
  isOpening: boolean;
  onOpen: () => void;
};

/**
 * The wrapped present. One short CSS animation runs when `isOpening` is set:
 * the sticker peels off and the box bursts away (see index.css, ~800ms).
 */
export function GiftBox({ isOpening, onOpen }: GiftBoxProps) {
  const pathId = useId();

  return (
    <button
      type="button"
      className={`giftbox${isOpening ? ' is-opening' : ''}`}
      onClick={onOpen}
      aria-disabled={isOpening}
      aria-label="Open your present"
    >
      <span className="giftbox__ribbon giftbox__ribbon--v" aria-hidden="true" />
      <span className="giftbox__ribbon giftbox__ribbon--h" aria-hidden="true" />
      <span className="sticker" aria-hidden="true">
        <svg className="sticker__ring" viewBox="0 0 100 100">
          <defs>
            <path id={pathId} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
          </defs>
          <text>
            <textPath href={`#${pathId}`}>TAP · TAP · TAP · TAP · TAP · TAP ·</textPath>
          </text>
        </svg>
        <span className="sticker__text">
          Open
          <br />
          me
        </span>
      </span>
    </button>
  );
}

export default GiftBox;
