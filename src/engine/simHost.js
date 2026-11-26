/* Pagina-kant van de Web Worker. Een RemoteSim heeft dezelfde velden die de
   experimenten van een Sim gebruiken (re, im, m, P, C, S, done, steps, pkL, pkR,
   reset()), maar het rekenen gebeurt in sim.worker.js.
   pump() vraagt per frame een paar stappen aan; zolang de worker nog bezig is
   wordt er niets bijgevraagd. Is de worker snel genoeg (desktop), dan loopt alles
   precies zo als in het origineel; is hij trager (telefoon), dan loopt alleen de
   golf langzamer en blijft de rest van de pagina vloeiend. */
export class SimHost {
  constructor() {
    this.worker = new Worker(new URL('./sim.worker.js', import.meta.url), { type: 'module' });
    this.sims = new Map();
    this.busy = false;
    this.nextId = 1;
    this.worker.onmessage = ({ data }) => this.receive(data);
  }

  create(p, acc) {
    const s = new RemoteSim(this, this.nextId++);
    this.sims.set(s.id, s);
    this.worker.postMessage({ t: 'create', id: s.id, p, acc });
    return s;
  }

  drop(s) {
    if (!s || !this.sims.has(s.id)) return;
    this.sims.delete(s.id);
    this.worker.postMessage({ t: 'drop', id: s.id });
  }

  /* jobs: [[sim, aantal stappen], ...]; snap: sims waarvan we re/im terug willen */
  pump(jobs, snap = []) {
    if (this.busy || !jobs.length) return;
    this.busy = true;
    this.worker.postMessage({
      t: 'step',
      jobs: Object.fromEntries(jobs.map(([s, n]) => [s.id, n])),
      snap: snap.map(s => s.id),
    });
  }

  receive(msg) {
    if (msg.t === 'mask') {
      const s = this.sims.get(msg.id);
      if (s) s.m = msg.m;
    } else if (msg.t === 'state') {
      this.busy = false;
      for (const id in msg.sims) {
        const s = this.sims.get(+id), o = msg.sims[id];
        if (!s) continue; // inmiddels vervangen door een nieuwe Sim
        s.done = o.done; s.steps = o.steps;
        if (o.re) { s.re = o.re; s.im = o.im; }
        if (o.P) { s.P = o.P; s.C = o.C; s.S = o.S; }
      }
    }
  }

  destroy() { this.worker.terminate(); this.sims.clear(); }
}

class RemoteSim {
  constructor(host, id) {
    this.host = host; this.id = id;
    this.re = null; this.im = null; this.m = null; this.P = null; this.C = null; this.S = null;
    this.done = false; this.steps = 0; this.pkL = 0; this.pkR = 0;
  }
  reset() {
    this.done = false; this.steps = 0; this.pkL = 0; this.pkR = 0;
    this.host.worker.postMessage({ t: 'reset', id: this.id });
  }
}
