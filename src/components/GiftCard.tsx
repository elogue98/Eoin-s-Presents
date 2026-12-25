import { Fragment, useEffect, useRef, type ReactNode } from 'react';
import type { Gift, GiftItem } from '../data/gifts';

/** Renders `**bold**` segments as <strong>; everything else as plain text. */
function renderInline(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>,
  );
}

/** Splits off the last word so it can take the accent colour. */
function renderTitle(title: string): ReactNode {
  const cut = title.lastIndexOf(' ');
  if (cut === -1) return title;
  return (
    <>
      {title.slice(0, cut)} <span className="poster__accent">{title.slice(cut + 1)}</span>
    </>
  );
}

function Item({ item }: { item: GiftItem }) {
  if (typeof item === 'string') {
    return <li className="poster__item">{renderInline(item)}</li>;
  }
  return (
    <li className="poster__item poster__item--pair">
      <span>{item.label}</span>
      <span className="poster__pill">{item.detail}</span>
    </li>
  );
}

export function GiftCard({ gift }: { gift: Gift }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The poster replaces the present button, so move focus to its heading.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, []);

  const isLongTitle = gift.title.length > 20;

  return (
    <article className="poster" aria-labelledby="gift-title">
      <header className="poster__hero">
        <p className="poster__for">Happy Christmas, {gift.recipientName}</p>
        <h1
          id="gift-title"
          ref={headingRef}
          tabIndex={-1}
          className={`poster__title${isLongTitle ? ' poster__title--long' : ''}`}
        >
          {renderTitle(gift.title)}
        </h1>
        {gift.subtitle && <p className="poster__sub">{gift.subtitle}</p>}
        {gift.badge && (
          <span className="poster__badge" aria-hidden="true">
            {gift.badge}
          </span>
        )}
      </header>

      {gift.message && <p className="poster__message">{gift.message}</p>}

      {gift.heroImage && (
        <figure className="poster__image">
          <img src={gift.heroImage} alt="" width={1200} height={600} />
        </figure>
      )}

      {gift.intro && <p className="poster__intro">{gift.intro}</p>}

      {gift.sections.map((section) => (
        <section className="poster__section" key={section.heading}>
          <h2 className="poster__section-title">{section.heading}</h2>
          <ul className="poster__list">
            {section.items.map((item) => (
              <Item key={typeof item === 'string' ? item : item.label} item={item} />
            ))}
          </ul>
        </section>
      ))}

      {gift.links?.map((link) => {
        const isMail = link.href.startsWith('mailto:');
        return (
          <a
            key={link.href}
            className="button"
            href={link.href}
            {...(!isMail && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {link.label}
            {!isMail && <span className="visually-hidden"> (opens in a new tab)</span>}
            <span aria-hidden="true">{isMail ? '→' : '↗'}</span>
          </a>
        );
      })}

      <footer className="poster__sign">{gift.signOff}</footer>
    </article>
  );
}

export default GiftCard;
