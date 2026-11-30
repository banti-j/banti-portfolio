# Banti Joarder — Developer Portfolio

Personal developer portfolio built with **React 19, TypeScript, Vite, Tailwind CSS v4, and Framer Motion**, showcasing AI/LLM applications, RAG systems, full-stack projects, and Oracle Cloud certifications.

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion, React Router DOM
- **Forms & Validation:** React Hook Form, Zod, Netlify Forms
- **Icons:** Lucide React, React Icons
- **Testing & Quality:** Vitest, React Testing Library, ESLint 9, TypeScript (`tsc -b`)
- **Hosting:** Netlify (`netlify.toml` configured)

## Local Development
```bash
npm install
npm run dev
```

## Quality Gates
```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Adding Your Photo & Redacted Resume
1. Place your optimized portrait at `public/images/profile/banti-joarder.webp` (or `.jpeg`).
2. Place your privacy-reviewed resume at `public/documents/Banti_Joarder_Resume.pdf`.

## Updating Content
All portfolio data is separated from UI components in `src/data/`:
- `src/data/profile.ts` — Name, headline, bio, social links, SEO metadata
- `src/data/skills.ts` — Categorized technical skills
- `src/data/experience.ts` — Work experience timeline
- `src/data/projects.ts` — Featured and additional projects + architecture steps
- `src/data/education.ts` — Academic qualifications
- `src/data/certifications.ts` — Certifications and training

## Netlify Deployment
- Build command: `npm run build`
- Publish directory: `dist`
- Configured in `netlify.toml` with SPA fallback routing, security headers, and Netlify Forms support.
