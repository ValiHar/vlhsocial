# vlh.social

Personal site built with React, TypeScript, Vite, Tailwind CSS and Anime.js.

## Local development

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Checks and production build

```sh
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages

The Pages workflow builds and publishes `dist` on pushes to `main`. It reads the site path from GitHub Pages. To preview the repository path locally, run `PAGES_BASE_PATH=/vlhsocial npm run build` followed by `PAGES_BASE_PATH=/vlhsocial npm run preview`.

## Legal notices

`impressum/index.html` and `datenschutz/index.html` are standalone pages. They work without JavaScript. The privacy notice has an English version at `/datenschutz/#en`.

The current text assumes a personal career portfolio based in Germany. Check the operator details, the handling of messages and the scope of any professional services before publishing. Revisit the notices if the hosting, analytics, embeds or contact methods change.

The build reads two values from an ignored `.env.local` file for local previews and the corresponding GitHub Actions repository secrets for publishing.

| Name | Public information |
| --- | --- |
| `LEGAL_STREET` | Street and house number where legal documents can be served |
| `LEGAL_CITY` | Postcode and town or city in Germany |

These values **will be visible to anyone visiting either notice**. Keeping them out of source control avoids storing them in the public commit history. Missing values show a draft label locally and stop the Pages workflow before publication.

## Customization

- Edit the section components under `src/components` and the theme in `src/index.css`.
- Update public project pages in `src/projects.json` and the consulting highlights in `src/components/WorkSection.tsx`. Give each project a unique slug and a category of `professional` or `fun`. Photos live in `public/photos`.
- Edit the employment and education timelines in `src/components/CvPage.tsx`. The print stylesheet is in `src/index.css`.
- The build generates HTML entry points for `/links/`, `/cv/` and each `/projects/<slug>/` in `dist`. Serve that directory at the configured base path with directory indexes enabled.
- The default contact links live in `src/contacts.ts`. Optionally override these public values in `.env.local`. Restart Vite after editing the file and rebuild for production.

| Variable | Value |
| --- | --- |
| `VITE_LINKEDIN_URL` | Full LinkedIn profile URL |
| `VITE_CV_URL` | Optional alternative to the built-in `/cv/` link |

## License

Personal / all rights reserved unless stated otherwise.
