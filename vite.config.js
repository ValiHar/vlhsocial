import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The postal address belongs on the two notices, not in Git or the application bundle.
function legalAddress(mode) {
  const env = loadEnv(mode, process.cwd(), 'LEGAL_');
  const street = env.LEGAL_STREET?.trim();
  const city = env.LEGAL_CITY?.trim();
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const address = street && city
    ? `${escape(street)}<br>${escape(city)}<br>Deutschland`
    : '<strong class="draft" lang="de">Entwurf · Anschrift fehlt</strong>';
  return {
    name: 'legal-address',
    transformIndexHtml(html) {
      return html.replaceAll('<!--postal-address-->', () => address);
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: (process.env.PAGES_BASE_PATH || '').replace(/\/$/, '') + '/',
  plugins: [react(), tailwindcss(), legalAddress(mode)],
  build: {
    rolldownOptions: {
      input: ['index.html', 'impressum/index.html', 'datenschutz/index.html'],
    },
  },
}));
