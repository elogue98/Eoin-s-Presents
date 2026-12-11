import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import GiftBox from '../components/GiftBox';
import GiftCard from '../components/GiftCard';
import { getGiftBySlug, type Gift } from '../data/gifts';
import { SEASON, SITE_NAME } from '../site';
import NotFoundPage from './NotFoundPage';

/** Matches the sticker-peel + box-burst keyframes in index.css. */
const OPEN_DURATION_MS = 800;

type Phase = 'sealed' | 'opening' | 'open';

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function GiftExperience({ gift }: { gift: Gift }) {
  const [phase, setPhase] = useState<Phase>('sealed');

  useEffect(() => {
    // Keep the tab title free of gift details.
    document.title = `A present for ${gift.recipientName} · ${SITE_NAME}`;
  }, [gift.recipientName]);

  useEffect(() => {
    if (phase !== 'opening') return;
    const timer = window.setTimeout(() => setPhase('open'), OPEN_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleOpen = () => {
    if (phase !== 'sealed') return;
    setPhase(prefersReducedMotion() ? 'open' : 'opening');
  };

  return (
    <main className={`stage theme-${gift.theme}`}>
      {phase === 'open' ? (
        <GiftCard gift={gift} />
      ) : (
        <div className="sealed">
          <p className="tag">{SEASON} · from Eoin</p>
          <h1 className="shout">
            For <span className="shout__outline">{gift.recipientName}</span>
          </h1>
          <GiftBox isOpening={phase === 'opening'} onOpen={handleOpen} />
          <p className="sealed__hint" aria-hidden="true">
            {phase === 'opening' ? 'Here we go…' : '↑ go on, tap it'}
          </p>
        </div>
      )}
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
