import { useRef } from 'react';
import type { GiftInfo as Info } from '../data/gifts';

/** A small text button that opens longer details in a pop-up. */
export function GiftInfo({ info }: { info: Info }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className="poster__minor-link"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        {info.title}
      </button>
      <dialog
        ref={dialogRef}
        className="info"
        aria-labelledby="info-title"
        // The content fills the dialog, so a click on the dialog itself is the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className="info__content">
          <header className="info__header">
            <h2 id="info-title" className="info__title">
              {info.title}
            </h2>
            <button type="button" className="info__close" onClick={close} aria-label="Close">
              ×
            </button>
          </header>
          {info.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <dl className="info__facts">
            {info.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
          {info.notes.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </dialog>
    </>
  );
}

export default GiftInfo;
