<div align="center">
  <img src="public/favicon.svg" alt="HK logo" width="80" />

# Harsh Kushwaha · Portfolio

**The portfolio of a full-stack developer, with a particle-filled backdrop, light and dark themes, and all content in one JSON file.**

### [View the live site →](https://akioatom.vercel.app)

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-12-0055FF?logo=framer&logoColor=white)](https://motion.dev)

</div>

## Highlights

- **Light and dark themes** that cross-fade, follow your system setting and remember your choice.
- **WebGL particle background** built with OGL, plus interactive particle text in the footer.
- **Purposeful motion:** a staggered hero entrance, scroll reveals and a scroll progress bar.
- **Works on any screen**, with an animated menu on phones and tablets.
- **Accessibility in mind:** visible keyboard focus and support for reduced-motion settings.
- **Live GitHub contribution graph**, with an image fallback if the API is unavailable.

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Motion |
| Graphics | OGL (WebGL), Canvas |
| Icons | Lucide, React Icons |
| Tooling | Vite 7, ESLint 9 |

## Quick start

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
git clone https://github.com/AkioAtom/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open `http://localhost:5173`.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Make it your own

1. Edit [`src/data/portfolio.json`](src/data/portfolio.json) to change your details, skills, projects and other content.
2. Replace the images and resume in [`public/`](public), then update any file names that changed.
3. If you add new fields, describe them in [`src/types/portfolio.ts`](src/types/portfolio.ts).

For example, your basic details live under `personalInfo`:

```json
{
  "personalInfo": {
    "name": "Your Name",
    "title": "Your Title",
    "email": "you@example.com"
  }
}
```

## Project structure

```text
src/
├── components/     # Navbar and reusable UI (particles, project cards)
├── context/        # Light and dark theme state
├── data/           # portfolio.json and its typed export
├── section/        # Page sections: Hero, About, Skills, Projects, Contact
├── types/          # TypeScript types for the content
├── App.tsx         # Page layout
└── index.css       # Global styles and theme colors
```

## Contact

Built by **Harsh Kushwaha**.

[GitHub](https://github.com/AkioAtom) · [LinkedIn](https://www.linkedin.com/in/harsh-kushwaha-697ba3289/) · [LeetCode](https://leetcode.com/u/AkioAtom/) · [Email](mailto:hkushwaha21305@gmail.com)