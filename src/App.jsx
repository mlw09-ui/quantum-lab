import { Suspense, useEffect, useState } from 'react';
import { ROUTES, SITE } from './routes.js';

const current = () => {
  const h = location.hash.slice(1);
  return ROUTES.find(r => r.slug === h) || ROUTES[0];
};

function setMeta(route) {
  document.title = `${route.label} · ${SITE.title}`;
  let m = document.querySelector('meta[name="description"]');
  if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
  m.content = route.description;
}

export default function App() {
  const [route, setRoute] = useState(current);

  useEffect(() => {
    const onHash = () => setRoute(current());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => { setMeta(route); window.scrollTo(0, 0); }, [route]);

  const { Page } = route;
  return (
    <>
      <header className="top">
        <div className="logo"><span>ψ</span>Quantum Lab</div>
        <nav className="route" aria-label="Experimenten">
          {ROUTES.map((r, i) => (
            <a key={r.slug} href={'#' + r.slug} className={r === route ? 'on' : undefined}><i>{i + 1}</i>{r.label}</a>
          ))}
        </nav>
      </header>

      {/* key: bij wisselen wordt de oude pagina echt afgebroken, dus zijn rekenlus stopt */}
      <Suspense fallback={<main style={{ minHeight: '100vh' }} />}>
        <Page key={route.slug} />
      </Suspense>

      <footer className="band" style={{ paddingBlock: 24 }}><div className="wrap">Quantum Lab, een lab voor quantummechanica in 8 experimenten.</div></footer>
    </>
  );
}
