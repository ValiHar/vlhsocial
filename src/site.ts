// Vite supplies "/" locally and the repository path on GitHub Pages.
const base = import.meta.env.BASE_URL;

export function siteUrl(path: string) {
  return base + path.replace(/^\//, '');
}

export const currentPath = location.pathname
  .slice(base.length - 1)
  .replace(/(\/index\.html|\/)$/, '');
