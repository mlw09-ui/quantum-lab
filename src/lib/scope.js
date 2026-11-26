/* Alles wat een experiment aan de pagina hangt (event listeners, ResizeObservers,
   workers) loopt via deze scope, zodat destroy() het bij het wisselen van pagina
   in één keer opruimt. */
export function createScope(root) {
  const ac = new AbortController();
  const cleanups = [];
  const $ = id => root.querySelector('#' + id);

  const listen = (el, type, fn) => el.addEventListener(type, fn, { signal: ac.signal });

  const resizeObserver = cb => {
    const ro = new ResizeObserver(cb);
    cleanups.push(() => ro.disconnect());
    return ro;
  };

  /* Uit het origineel; nu binnen deze pagina gezocht en met opruimbare listeners. */
  const predictWire = (pred, ctrl, cb) => {
    for (const b of root.querySelectorAll(pred + ' .opt')) listen(b, 'click', () => {
      root.querySelector(pred).hidden = true; root.querySelector(ctrl).hidden = false; cb(b.dataset.v);
    });
  };
  const showVerdict = (id, title, text) => {
    $(id).hidden = false; $(id).querySelector('h3').textContent = title; $(id).querySelector('p').textContent = text;
  };

  return {
    $, listen, resizeObserver, predictWire, showVerdict,
    onDestroy: fn => cleanups.push(fn),
    destroy() { ac.abort(); for (const fn of cleanups.splice(0)) fn(); },
  };
}
