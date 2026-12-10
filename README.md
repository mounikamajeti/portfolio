
# Mounika's Portfolio

A responsive React + TypeScript portfolio built with Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite.

## Personalize your information

Edit `src/data.ts`. Update your name, email, GitHub username and URL, LinkedIn URL, education, experience, achievements, skills and project details.

Verify all information before publishing.

## Resume

Place your PDF at `public/resume.pdf`.

## GitHub repositories

Create a `.env` file in the project root and add:

```env
VITE_GITHUB_USERNAME=your-github-username
```

Restart the Vite server after changing `.env`.

## Contact form

Create a form at https://formspree.io and add its endpoint to `.env`:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

Without Formspree, the form uses a mailto fallback if you add your email in `src/data.ts`.

## Production build

```bash
npm run build
npm run preview
```

The production files are created in `dist/`.

## Deploy

Import this repository into Vercel. Use `npm run build` as the build command and `dist` as the output directory.