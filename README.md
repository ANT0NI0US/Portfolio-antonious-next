# Antonious Nasr — Personal Portfolio

A personal developer portfolio built with Next.js. Covers frontend, full-stack and backend-leaning work: real projects from crēation LLC and Smart Gate, personal MERN projects, a full skills/experience breakdown, and a CV picker for three different role variants.

**Live:** https://antonious-nasr-kamel-portfolio.vercel.app/

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Framer Motion for animation
- React Hook Form + EmailJS for the contact form
- react-multi-carousel for project carousels

## Pages

- `/` — Home: banner, highlighted projects, tech skills, CV picker (Frontend / Full Stack / Backend)
- `/about` — Background, experience timeline, skills
- `/projects` — Full project list (company + personal work), with per-project detail pages
- `/services` — Services offered, with per-service detail pages
- `/contact` — Contact form

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/            # Next.js App Router routes
  components/
    pages/        # Page-specific sections (home, about, projects, services, contact)
  data/           # Content: projects, experiences, tech skills, services
```
