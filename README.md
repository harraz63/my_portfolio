# Software Engineer Portfolio

Run `npm ci` followed by `npm run dev`. Open [localhost:3000](http://localhost:3000).

- Edit `src/data/profile.ts` for the profile, tools, skills, work history, GitHub username and email.
- The contact form sends to the profile email through FormSubmit. Confirm the activation email after the first submission or a recipient change.
- Edit `src/content/projects.ts` to update case studies. Use a unique URL-safe slug for each project. The homepage and static project pages share this data.
- Keep `public/Ahmed-Harraz-CV.pdf` in sync with the profile. The GitHub calendar refreshes daily on request and falls back to the profile link when unavailable.
- Run `npm run lint` and `npm run build` to check the site. Use `npm start` to preview the production build.
