import { Fragment, useEffect, useRef, type ReactNode } from 'react';
import type { Gift, GiftBooking, GiftItem } from '../data/gifts';
import GiftInfo from './GiftInfo';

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

function Booking({ booking }: { booking: GiftBooking }) {
  const now = new Date();
  const dates = booking.dates
    .map((iso) => new Date(`${iso}T09:00:00`))
    .filter((date) => date > now);

  return (
    <section className="booking">
      <h2 className="booking__title">Tap a date to book it by email</h2>
      <ul className="booking__dates">
        {dates.map((date) => {
          const full = date
            .toLocaleDateString('en-GB', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })
            .replace(',', '');
          const href = `mailto:${booking.email}?subject=${encodeURIComponent(booking.subject)}&body=${encodeURIComponent(booking.body(full))}`;
          return (
            <li key={full}>
              <a className="booking__date" href={href} aria-label={`Email to book ${full}`}>
                <span className="booking__day">{date.getDate()}</span>
                {date.toLocaleDateString('en-GB', { month: 'short' })}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="booking__details">
        {booking.details}
        {'\n'}
        <a href={`mailto:${booking.email}`}>{booking.email}</a>
      </p>
    </section>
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
        <p className="poster__for">{gift.greeting ?? 'Happy Christmas'}, {gift.recipientName}</p>
        <h1
          id="gift-title"
          ref={headingRef}
          tabIndex={-1}
          className={`poster__title${isLongTitle ? ' poster__title--long' : ''}`}
        >
          {renderTitle(gift.title)}
        </h1>
        {gift.subtitle && <p className="poster__sub">{gift.subtitle}</p>}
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

      {gift.booking && <Booking booking={gift.booking} />}

      {gift.links?.map((link) => (
        <a
          key={link.href}
          className="button"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
          <span className="visually-hidden"> (opens in a new tab)</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}

      {gift.info && <GiftInfo info={gift.info} />}

      <footer className="poster__sign">{gift.signOff}</footer>
    </article>
  );
}

export default GiftCard;
