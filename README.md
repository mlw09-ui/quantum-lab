# Quantum Lab

Quantummechanica in 8 interactieve experimenten. React + Vite, gehost op GitHub Pages.

```
npm install
npm run dev      # lokaal op http://localhost:5173
npm run build    # productiebuild in dist/
```

## Opbouw

```
src/
  App.jsx               header, hash-routing (#spin enz.), <title> en meta description per pagina
  routes.js             de 8 experimenten: slug, naam, description, pagina (lazy geladen)
  hooks/useExperiment.js  start/stopt de rekenlus van de pagina die open staat
  engine/
    grid.js             roosterconstanten 2D-simulatie
    sim2d.js            FFT, split-step Sim (experiment 1 en 2)
    sim.worker.js       draait Sim in een Web Worker
    simHost.js          pagina-kant van die worker
    fft.js              1D FFT (experiment 3 en 5)
  lib/
    bloch.js            Bloch-bol (experiment 2, 6, 8)
    colors.js           fase-kleurentabel, golflengte -> kleur
    helpers.js          kleine hulpjes (nl-getallen, sliders, canvas)
    scope.js            opruimbare listeners/observers per pagina
  experiments/<slug>/
    Page.jsx            tekst en opmaak van de pagina
    run.js              de rekencode van dat experiment
original/index.html     de oorspronkelijke versie in één bestand (ter vergelijking, wordt niet gepubliceerd)
```

De rekenkern (Sim, FFT, split-step, transfermatrix, Wigner-functie) is letterlijk
uit `original/index.html` overgenomen.

## Online zetten

`.github/workflows/deploy.yml` bouwt en publiceert bij elke push naar `main`.
Eenmalig op GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
