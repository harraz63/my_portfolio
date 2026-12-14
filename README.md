# Software Engineer Portfolio

Run `npm ci` followed by `npm run dev`. Open [localhost:3000](http://localhost:3000).

## Content

- `src/data/profile.ts`: profile, tools, skills, work history, education and testimonials, in English and Arabic. The testimonials section stays hidden while the list is empty.
- `src/content/projects.ts`: case studies. Each project has a unique URL-safe slug, its media (`phones`, `tabs`, `browser` or an illustration), optional `outcomes` (shown as "Results") and an optional public `repo` link.
- `src/content/notes.ts`: technical notes, in English only. `/ar/notes/...` redirects to the English note.
- `src/i18n/dictionary.ts`: interface text for both languages.
- Keep `public/Ahmed-Harraz-CV.pdf` in sync with the profile.

## Languages

English is served at the root (`/`, `/projects/mabeet`) and Arabic under `/ar`. `src/proxy.ts` rewrites unprefixed URLs to the `[lang]` routes and redirects `/en/...` to the unprefixed URL.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Production URL used for canonical links, the sitemap and social previews. Falls back to the Vercel production URL. |
| `RESEND_API_KEY` | Sends contact messages through Resend. Without it, the server forwards messages to FormSubmit, which needs a one-time activation email. |
| `CONTACT_FROM` | Resend sender, such as `Portfolio <hello@your-domain>`. Defaults to Resend's test sender, which only delivers to the Resend account owner. |
| `CONTACT_TO` | Recipient of contact messages. Defaults to the profile email. |
| `GITHUB_TOKEN` | A token with no scopes. Reads the contribution calendar from the GitHub API instead of parsing the public page. |

Analytics uses Vercel Web Analytics: enable it in the Vercel project settings.

## Checks

- `npm run lint` and `npm run build`.
- `npm run test:e2e` runs the Playwright tests against the production build (build first; run `npx playwright install chromium` once).
- GitHub Actions runs all of the above on every push to `main` and on pull requests.
