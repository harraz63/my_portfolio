# Software Engineer Portfolio

Run `npm ci` followed by `npm run dev`. Open [localhost:3000](http://localhost:3000).

## Content

- `src/data/profile.ts`: profile, tools, skills, work history, education and testimonials, in English and Arabic. The testimonials section stays hidden while the list is empty.
- `src/content/projects.ts`: case studies. Each project has a unique URL-safe slug, its media (`phones`, `tabs`, `browser` or an illustration), optional `outcomes` (shown as "Results") and an optional public `repo` link.
- `src/content/notes.ts`: bilingual technical notes with shared code examples.
- `src/i18n/dictionary.ts`: interface text for both languages.
- Keep `public/Ahmed-Harraz-CV.pdf` in sync with the profile.

## Languages

English is served at the root (`/`, `/projects/mabeet`) and Arabic under `/ar`. `next.config.ts` rewrites English pages internally and redirects explicit English page prefixes to their canonical URLs.

## Environment variables

| Variable                                             | Purpose                                                                                                                                                                     |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`                                           | Production URL used for canonical links, the sitemap and social previews. Falls back to the Vercel production URL.                                                          |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Set both on all server instances to share the contact limit of 3 requests per IP in 10 minutes. A Vercel KV REST URL/token pair also works. The database must support EVAL. |
| `RESEND_API_KEY`                                     | Sends contact messages through Resend. Without it, the server forwards messages to FormSubmit, which needs a one-time activation email.                                     |
| `CONTACT_FROM`                                       | Resend sender, such as `Portfolio <hello@your-domain>`. Defaults to Resend's test sender, which only delivers to the Resend account owner.                                  |
| `CONTACT_TO`                                         | Recipient of contact messages. Defaults to the profile email.                                                                                                               |
| `GITHUB_TOKEN`                                       | A token with no scopes. Reads the contribution calendar from the GitHub API instead of parsing the public page.                                                             |

Without Redis, the limiter runs in memory per process. If configured Redis fails, the form shows the direct email fallback. Configure the reverse proxy to replace incoming forwarded IP headers with the client address.

Analytics uses Vercel Web Analytics: enable it in the Vercel project settings.

## Checks

- `npm run lint` and `npm run build`.
- `npm run test:e2e` runs the Playwright tests against the production build (build first; run `npx playwright install chromium` once).
- GitHub Actions runs all of the above on every push to `main` and on pull requests.
