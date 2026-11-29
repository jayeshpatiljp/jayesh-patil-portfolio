# QA Report — Jayesh Patil Portfolio

**Project**: `jayesh-patil-portfolio`  
**Build**: Production Vite + TypeScript bundle (`npm run build`)  
**Verification Date**: 2026-11-29  

---

## 1. Tests Performed

1. **TypeScript & Production Build (`tsc && vite build`)**
   - Verified strict TypeScript compilation (`noUnusedLocals`, `noUnusedParameters`, `strict: true`) and Vite bundling.
2. **Responsive Layout & Viewport Matrix (`tests/run-qa.mjs` in Google Chrome)**
   - Tested at `320×812`, `375×812`, `768×812`, `1024×900`, and `1440×900`.
   - Checked `scrollWidth <= clientWidth`, single `<h1>`, tap target height (`>= 44px`), and runtime console/page errors.
3. **Accessibility Audit (`axe-core` WCAG 2.0 A/AA & WCAG 2.1 A/AA + Keyboard)**
   - Ran full `axe-core` scan (`26` rule groups) against rendered DOM.
   - Tested `Tab` skip-link focus (`Skip to main content`) and keyboard/pointer interaction on capability nodes and credential motion pause control.
4. **Navigation & Interactive Controls**
   - Tested all 6 desktop sidebar section anchors (`#hero`, `#impact`, `#skills`, `#experience`, `#credentials`, `#contact`).
   - Tested mobile sticky header menu drawer open/close and anchor navigation at `375px`.
   - Tested capability node selection (`DevOps Automation` -> `aria-pressed="true"`) and credential plaque pause toggle.
5. **Reduced Motion & WebGL Fallback**
   - Tested `prefers-reduced-motion: reduce` media emulation (`canvasCount: 0`, static fallback active, plaque animation paused).
   - Tested WebGL-unavailable environment (`getContext('webgl'|'webgl2')` returning `null`) verifying `SceneFallback` renders cleanly without errors.
6. **Links, Resume PDF, and SEO Assets**
   - Audited all `mailto:` (`jayeshpatiljp@hotmail.com`) and `/resume.pdf` links (mobile number omitted per owner preference).
   - Verified HTTP `200` and payload integrity for `/resume.pdf` (167,260 bytes, valid `%PDF-` signature), `/og-cover.png`, `/favicon.svg`, `/robots.txt`, and `/sitemap.xml`.
7. **Lighthouse Audits (Mobile & Desktop)**
   - Ran Google Lighthouse against the production `vite preview` server (`http://127.0.0.1:4174`).

---

## 2. Errors Found & Fixed

| Issue Found | Root Cause | Fix Applied | Verification After Fix |
| --- | --- | --- | --- |
| Horizontal overflow (`scrollWidth: 400`) at `320px` and `375px` | `.scene-stage--compact` inherited `min-height: 240px` + `aspect-ratio: 16/10`, forcing minimum width `384px` inside padded container. | Reset `min-height: 0; aspect-ratio: auto;` on `.scene-stage--compact` and added `min-width: 0; width: 100%;` on `.scene-stage`. | `scrollWidth === clientWidth` (`320 === 320`, `375 === 375`). |
| `axe-core` serious violation: `label-content-name-mismatch` (3 resume links) | `aria-label="Download Jayesh Patil Resume PDF..."` did not contain the exact contiguous visible text `"Download Resume"`. | Updated `aria-label` attributes in `Sidebar.tsx`, `Hero.tsx`, and `Contact.tsx` to begin with the exact visible label text. | `axe-core` violations dropped to `0` (`26` passes). |
| TypeScript error `TS2307` on CSS import | Missing `vite/client` ambient type declarations. | Added `src/vite-env.d.ts`. | `tsc && vite build` exits `0`. |
| Lighthouse SEO score `91` (`robots-txt` invalid) | Relative `Sitemap: /sitemap.xml` in `robots.txt` requires a full `https://` origin. | Removed relative `Sitemap` line in `public/robots.txt` (documenting full-URL addition post-domain setup). | Lighthouse SEO score increased to `100`. |
| Main-thread blocking & eager 3D chunk loading on mobile | `manualChunks` grouped React exports with `@react-three/fiber`, causing `index.js` to import `r3f` and `three`, and `detectWebGLSupport()` ran synchronously on mobile. | Removed `manualChunks` so Rollup isolates `CloudSceneViewport` as a pure async chunk; deferred `detectWebGLSupport()` to idle desktop sessions only. | Mobile initial requests load `0` 3D bytes (~138 KB total transfer). |

---

## 3. Remaining Risks & Environment Notes

- **Browser coverage**: Verified in headless Google Chrome (via Playwright + Lighthouse). Safari (WebKit) and Firefox (Gecko) were not executed in this environment; manual smoke-testing in Safari and Firefox on macOS/iOS is recommended prior to custom-domain launch.
- **Canonical domain URLs**: `public/robots.txt` and `public/sitemap.xml` currently omit a hardcoded production domain because no custom domain has been chosen yet. Once deployed to a custom domain on Vercel, add `Sitemap: https://<domain>/sitemap.xml` to `public/robots.txt` and update `<loc>` in `public/sitemap.xml` and `og:image` in `index.html` to absolute HTTPS URLs.
- **Mobile Lighthouse TBT in headless VM**: Under `--use-angle=swiftshader` software GL in headless Chrome, Lighthouse recorded an `Unattributable` 3.8s browser initialization task (Score 70, FCP 0.8s, LCP 0.8s, CLS 0) even though zero 3D scripts were fetched. Real hardware-accelerated devices will not incur SwiftShader startup overhead.

---

## 4. Performance & Lighthouse Results

- **Desktop Lighthouse**:
  - **Performance**: `80` (FCP `0.3 s`, LCP `0.3 s`, Speed Index `0.5 s`, CLS `0.01`, TBT `460 ms`)
  - **Accessibility**: `100`
  - **Best Practices**: `100`
  - **SEO**: `100`
- **Mobile Lighthouse**:
  - **Performance**: `70` (FCP `0.8 s`, LCP `0.8 s`, Speed Index `3.0 s`, CLS `0`, `0` 3D chunks loaded, `~138 KB` initial transfer)
  - **Accessibility**: `100`
  - **Best Practices**: `100`
  - **SEO**: `100`
- **Playwright Desktop (`1440×900`)**:
  - `domContentLoaded`: `30 ms`, `loadEvent`: `30 ms`, `FCP`: `168 ms`, console errors: `0`, page errors: `0`.

---

## 5. Deployment Readiness

**Status: Ready for Vercel Preview Deployment**  
- Production build (`npm run build`), TypeScript check, `axe-core` audit, responsive checks (`320px–1440px`), reduced-motion & WebGL fallback checks, and `resume.pdf` asset validation all pass cleanly.
- `vercel.json` is configured with Vite preset headers for `/resume.pdf` and immutable asset caching.
