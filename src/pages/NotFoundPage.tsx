import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE_NAME } from '../site';

export function NotFoundPage() {
  useEffect(() => {
    document.title = `Not found · ${SITE_NAME}`;
  }, []);

  return (
    <main className="stage theme-evergreen">
      <div className="home">
        <p className="tag">Return to sender</p>
        <h1 className="shout shout--compact">
          No present <span className="shout__outline">here</span>
        </h1>
        <div className="home__panel">
          <p className="home__lede">Double-check the link Eoin sent you, or head back to the start.</p>
        </div>
        <Link className="button" to="/">
          Back to the start
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
