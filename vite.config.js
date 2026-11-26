import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' = alle paden relatief. Omdat de site hash-routing gebruikt (#spin enz.)
// is er maar één echte pagina, dus dit werkt op GitHub Pages onder
// https://<naam>.github.io/<repo>/ ongeacht de repo-naam, en ook op een eigen domein.
export default defineConfig({
  base: './',
  plugins: [react()],
  worker: { format: 'es' },
});
