import { useEffect, useRef } from 'react';

/* Koppelt de imperatieve code van een experiment aan zijn pagina.
   mount(root) geeft { frame, size, destroy }. Zolang de pagina open staat draait
   er één requestAnimationFrame-lus; bij wisselen van pagina stopt die meteen en
   ruimt destroy() listeners, observers en eventuele Web Workers op. */
export default function useExperiment(mount) {
  const ref = useRef(null);
  useEffect(() => {
    const ex = mount(ref.current);
    let raf = 0;
    const loop = () => { raf = requestAnimationFrame(loop); ex.frame(!document.hidden); };
    raf = requestAnimationFrame(loop);
    const first = requestAnimationFrame(() => ex.size());
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(first); ex.destroy(); };
  }, [mount]);
  return ref;
}
