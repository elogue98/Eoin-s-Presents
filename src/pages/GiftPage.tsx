import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { NightScene } from '../components/Festive';
import GiftBox from '../components/GiftBox';
import GiftCard from '../components/GiftCard';
import { getGiftBySlug, type Gift } from '../data/gifts';
import { playJingleBells, playShake } from '../jingle';
import { SITE_NAME } from '../site';
import NotFoundPage from './NotFoundPage';

/** Matches the lid-off and flash keyframes in index.css. */
const OPEN_DURATION_MS = 1500;
const SHAKES_TO_OPEN = 3;

const HINTS = ['Give it a shake!', 'Ooh, something’s rattling…', 'One more, nearly there!', 'Ho ho ho!'];

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function GiftExperience({ gift }: { gift: Gift }) {
  const [shakes, setShakes] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const isOpening = shakes >= SHAKES_TO_OPEN;

  useEffect(() => {
    // Keep the tab title free of gift details.
    document.title = `A present for ${gift.recipientName} · ${SITE_NAME}`;
  }, [gift.recipientName]);

  useEffect(() => {
    if (!isOpening) return;
    const timer = window.setTimeout(() => setIsOpen(true), OPEN_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isOpening]);

  const handleTap = () => {
    if (isOpening) return;
    if (prefersReducedMotion()) {
      setIsOpen(true);
      return;
    }
    const next = shakes + 1;
    if (next === SHAKES_TO_OPEN) playJingleBells();
    else playShake(next);
    setShakes(next);
  };

  return (
    <main className={`stage stage--night theme-${gift.theme}`}>
      <NightScene />
      {isOpen ? (
        <GiftCard gift={gift} />
      ) : (
        <div className="sealed">
          <h1 className="sealed__title">
            <span className="sealed__for">A present for</span> {gift.recipientName}
          </h1>
          <GiftBox shakes={shakes} isOpening={isOpening} onTap={handleTap} />
          <p className="sealed__hint" aria-live="polite">
            {HINTS[shakes]}
          </p>
        </div>
      )}
      {isOpening && <div className="flash" aria-hidden="true" />}
    </main>
  );
}

export function GiftPage() {
  const { slug } = useParams<{ slug: string }>();
  const gift = slug ? getGiftBySlug(slug) : undefined;

  if (!gift) return <NotFoundPage />;

  // Keyed so moving between gift links always starts wrapped.
  return <GiftExperience key={gift.slug} gift={gift} />;
}

export default GiftPage;
