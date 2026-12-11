import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gifts } from '../data/gifts';
import { SEASON, SITE_NAME } from '../site';

export function HomePage() {
  useEffect(() => {
    document.title = SITE_NAME;
  }, []);

  return (
    <main className="stage theme-evergreen">
      <div className="home">
        <p className="tag">{SEASON}</p>
        <h1 className="shout shout--compact">
          Eoin’s <span className="shout__outline">Presents</span>
        </h1>

        <div className="home__panel">
          <span className="home__sticker" aria-hidden="true">
            Ho
            <br />
            ho
            <br />
            ho
          </span>
          <p className="home__lede">
            Got a link from Eoin? Open it on your phone and there’s a present waiting for you.
          </p>
          <p className="home__note">Each one is just for the person it was sent to.</p>
        </div>

        {/* Recipient links are a local convenience only; never shown on the live site. */}
        {import.meta.env.DEV && (
          <nav className="dev-links" aria-label="Development links">
            <span>Dev only:</span>
            {gifts.map((gift) => (
              <Link key={gift.slug} to={`/${gift.slug}`}>
                /{gift.slug}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}

export default HomePage;
