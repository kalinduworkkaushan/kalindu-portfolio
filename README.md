# Kalindu Kaushan Gunawardane — Portfolio

A responsive React + Vite portfolio with a shared visual system and separate presentation routes for development, IT support, data and applied machine learning, and IT audit interests.

## Portfolio pages

- `/` — Software development portfolio
- `/it-support` — IT support and systems portfolio
- `/data-analyst` — Data and applied machine-learning profile
- `/it-audit` — IT audit and technology-risk interests

The project cards use custom technical diagrams to explain each project's architecture, workflow, feature set or support scope. These diagrams are visual summaries, not screenshots of running applications.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## CVs and contact

The Developer and IT Support portfolio pages link to their corresponding CV PDFs in `public/cv/`. The contact form opens the visitor's default email application with the message prefilled; it does not submit to a backend service.

## Project information and links

Project descriptions and experience details are grounded in the supplied Developer and IT Support CVs. The Cinnamon Lakeside example is labelled as a professional-experience case study, not a personal side project. GitHub and live-demo links are only shown when a verified destination is available; add project-specific URLs in `src/data.js` when ready.

The Data & ML and IT Audit & Risk pages are alternate profile views, not claims of employment in those roles. The IT Audit view describes an area of career interest rather than prior audit experience.

## Deployment

This is a Vite single-page application. Configure the hosting platform to rewrite client-side routes to `index.html`. A Vercel rewrite is included in `vercel.json`.
