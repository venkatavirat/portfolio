# Virat Vallabhaneni Portfolio

A responsive Next.js and Tailwind CSS portfolio for Venkata Virat Vallabhaneni.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run lint
npm run build
npm start
```

## Update personal information

Edit `app/data/profile.ts` for links, education, skills, and projects.

Missing assets:

- Replace the profile illustration with a real portrait at `public/profile.jpg`.
- Add an email address and update `app/data/profile.ts`.
- Add `public/resume.pdf` and set `profile.resume` to `/resume.pdf`.

## Publishing

The site has no required environment variables. Push this folder to a new GitHub repository, then import that repository into Vercel. Deployment should only be performed after your approval.
