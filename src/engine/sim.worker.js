/* Web Worker: hier draait de 2D-Schrödingersimulatie (Sim uit sim2d.js, ongewijzigd),
   zodat de pagina zelf vloeiend blijft, ook op een telefoon.
   Berichten van de pagina:
     {t:'create', id, p, acc}   nieuwe Sim
     {t:'reset', id}            Sim.reset()
     {t:'drop', id}             Sim weggooien
     {t:'step', jobs:{id:n}, snap:[id]}   n stappen per Sim, daarna toestand terugsturen
   Antwoord op 'step': {t:'state', sims:{id:{done, steps, re?, im?, P?, C?, S?}}}
   re/im gaan als Float32-kopie mee (alleen voor het tekenen); P/C/S (de natuurkunde
   voor het scherm) als volledige Float64-kopie, één keer, zodra de Sim klaar is. */
import { Sim } from './sim2d.js';

const sims = new Map();

self.onmessage = ({ data: msg }) => {
  if (msg.t === 'create') {
    const s = new Sim(msg.p, msg.acc);
    sims.set(msg.id, s);
    const m = new Float32Array(s.m);
    self.postMessage({ t: 'mask', id: msg.id, m }, [m.buffer]);
  } else if (msg.t === 'reset') {
    sims.get(msg.id)?.reset();
  } else if (msg.t === 'drop') {
    sims.delete(msg.id);
  } else if (msg.t === 'step') {
    const out = {}, transfer = [];
    for (const id in msg.jobs) {
      const s = sims.get(+id);
      if (!s) continue;
      for (let i = 0; i < msg.jobs[id] && !s.done; i++) s.step();
      const o = { done: s.done, steps: s.steps };
      if (msg.snap.includes(+id)) {
        o.re = new Float32Array(s.re); o.im = new Float32Array(s.im);
        transfer.push(o.re.buffer, o.im.buffer);
      }
      // net als finishRun() in het origineel: na de eerste keer klaar stopt het optellen
      if (s.done && s.acc) {
        o.P = s.P.slice(); o.C = s.C.slice(); o.S = s.S.slice(); s.acc = false;
        transfer.push(o.P.buffer, o.C.buffer, o.S.buffer);
      }
      out[id] = o;
    }
    self.postMessage({ t: 'state', sims: out }, transfer);
  }
};
