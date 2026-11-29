# Jayesh Patil — Senior Cloud Engineer Portfolio

A responsive, accessible 3D portfolio website for **Jayesh Patil, Senior Cloud Engineer**, built around the visual concept **Cloud Systems in Motion**. All biographical details, roles, dates, certifications, skills, metrics, and contact channels are sourced directly from Jayesh Patil's resume in `src/data/resume.ts`.

## Visual & Architectural Approach

- **Resume-connected design language**: Off-white paper canvas (`#F5F5F3`), dark slate-navy ink (`#263B48`), fine hairline dividers (`#C8CED0`), cloud blue (`#177AC3`), and mint (`#85DED4`) accents.
- **Code-generated 3D system**: Built strictly with Three.js primitives via React Three Fiber and Drei (`RoundedBox`, spheres, torus rings, bezier `Line` data paths, and experience planes) with zero external `.glb`/`.gltf` models or heavy textures.
- **Accessible by design**: Semantic HTML landmarks, single `<h1>`, visible skip link, keyboard-accessible controls outside the `<canvas>`, decorative 3D elements marked `aria-hidden="true"`, `prefers-reduced-motion` support, and a prepared CSS/SVG fallback (`SceneFallback.tsx`) for compact mobile screens, reduced-motion mode, and WebGL-unavailable environments.
- **Performance & SEO**: Self-hosted variable Inter and Manrope fonts, lazy-loaded 3D viewport chunk, `IntersectionObserver` + `visibilitychange` frame-loop pausing when off-screen or hidden, `robots.txt`, `sitemap.xml`, Open Graph cover image, and `Person` JSON-LD metadata.

## Project Structure

```text
jayesh-patil-portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-cover.png
│   ├── resume.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Contact.tsx
│   │   ├── Credentials.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Icons.tsx
│   │   ├── ImpactMetrics.tsx
│   │   ├── SceneFallback.tsx
│   │   ├── Sidebar.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── resume.ts
│   ├── scene/
│   │   ├── CapabilityNodes.tsx
│   │   ├── CloudCore.tsx
│   │   ├── CloudSceneViewport.tsx
│   │   ├── DataPaths.tsx
│   │   ├── ExperienceLayers.tsx
│   │   ├── SceneController.tsx
│   │   └── sceneConfig.ts
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/
│   ├── accessibility.spec.ts
│   ├── navigation.spec.ts
│   └── run-qa.mjs
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Setup & Local Development

### Prerequisites

- Node.js 20+ (tested on Node v22.23.5)
- npm 10+

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Testing & QA

Run the automated Playwright + `axe-core` verification suite against the production `vite preview` bundle (requires Google Chrome installed locally):

```bash
npm run build
npm run qa
```

The QA suite (`tests/run-qa.mjs`) verifies:
- Responsive layout across `320px`, `375px`, `768px`, `1024px`, and `1440px` viewports with zero horizontal overflow
- Tap target height (`>= 44px`) on interactive controls
- WCAG 2.1 A/AA accessibility checks via `axe-core`
- Keyboard focus, skip link, sidebar navigation, mobile drawer navigation, capability node selection, and credential plaque motion toggle
- `prefers-reduced-motion: reduce` and WebGL-unavailable fallback behavior
- HTTP 200 verification for `/resume.pdf` (valid PDF), `/og-cover.png`, `/favicon.svg`, `/robots.txt`, and `/sitemap.xml`

## Deployment on Vercel

A pre-configured `vercel.json` is included in the repository root.

### Option A: GitHub + Vercel Dashboard

1. Push this repository to a GitHub repository (excluding `node_modules` and `dist`).
2. Log in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import the GitHub repository and confirm the **Vite** framework preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Deploy a **Preview URL** first and verify `/`, `/resume.pdf`, `/robots.txt`, and `/sitemap.xml`.
5. Connect your custom domain and promote to **Production**.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

## Updating Resume Content

All copy, metrics, capabilities, experience bullets, credentials, and contact links live in `src/data/resume.ts`. Update `src/data/resume.ts` and replace `public/resume.pdf` whenever the resume changes.
