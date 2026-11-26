import { lazy } from 'react';

/* De 8 experimenten in volgorde. slug = de hash in de URL (#spin enz.).
   Elke pagina wordt pas geladen als je hem opent (eigen JS-bestand). */
export const SITE = {
  title: 'Quantum Lab',
  description: 'Quantum Lab: quantummechanica in 8 interactieve experimenten, van de dubbele spleet tot de qubit. Elke simulatie rekent echt, live in je browser.',
};

export const ROUTES = [
  {
    slug: 'dubbele-spleet', label: 'De dubbele spleet',
    description: 'Schiet elektronen één voor één door twee spleten en zie een interferentiepatroon ontstaan. Live Schrödinger-simulatie, met λL/d en de klassieke check.',
    Page: lazy(() => import('./experiments/dubbele-spleet/Page.jsx')),
  },
  {
    slug: 'kijken', label: 'Kijken verandert alles',
    description: 'Zet een detector bij de spleten en zie de strepen verdwijnen. Complementariteit, V² + D² ≤ 1 en de quantumgum, met het pad als pijl op een Bloch-bol.',
    Page: lazy(() => import('./experiments/kijken/Page.jsx')),
  },
  {
    slug: 'golfpakket', label: 'Het golfpakket',
    description: 'Waarom een elektron uitsmeert: volg een golfpakket door de faseruimte, met de Wigner-functie, kattoestanden en de onzekerheidsrelatie van Heisenberg.',
    Page: lazy(() => import('./experiments/golfpakket/Page.jsx')),
  },
  {
    slug: 'doos', label: 'Deeltje in een doos',
    description: 'Sluit een elektron op in een doos en ontdek waarom alleen vaste energieën mogen (n²). Met superposities, metingen en de kleuren van quantum dots.',
    Page: lazy(() => import('./experiments/doos/Page.jsx')),
  },
  {
    slug: 'tunnelen', label: 'Tunnelen',
    description: 'Een elektron dat door een muur gaat die het niet over kan. Live simulatie, exacte doorlaatkans, resonant tunnelen en de scanning-tunnelmicroscoop.',
    Page: lazy(() => import('./experiments/tunnelen/Page.jsx')),
  },
  {
    slug: 'spin', label: 'Spin',
    description: 'Stuur zilveratomen door Stern-Gerlach-magneten die je zelf draait. Zie waarom spin maar twee uitkomsten heeft en hoe een X-meting de Z-spin wist.',
    Page: lazy(() => import('./experiments/spin/Page.jsx')),
  },
  {
    slug: 'verstrengeling', label: 'Verstrengeling',
    description: 'Speel het spel van Alice en Bob: geen afspraak komt boven 75%, verstrengelde deeltjes halen 85%. De Bell-ongelijkheid, zelf getest.',
    Page: lazy(() => import('./experiments/verstrengeling/Page.jsx')),
  },
  {
    slug: 'qubit', label: 'De qubit',
    description: 'Draai een qubit over de Bloch-bol met de poorten X, Y, Z, H, S en T, meet hem en los de uitdagingen op. De basis van een quantumcomputer.',
    Page: lazy(() => import('./experiments/qubit/Page.jsx')),
  },
];
