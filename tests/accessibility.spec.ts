/**
 * Accessibility verification specification for Jayesh Patil's portfolio.
 * Executed via `npm run qa` (tests/run-qa.mjs) with axe-core + Playwright Chrome.
 *
 * Verifies:
 * - Single <h1> and semantic landmarks (<aside>, <header>, <main>, <section>, <footer>)
 * - Visible skip link to #main-content
 * - WCAG 2.1 A/AA contrast (>= 4.5:1) and zero axe-core violations
 * - Decorative 3D stage marked aria-hidden="true" with HTML controls outside canvas
 * - Reduced-motion mode disables continuous animation and renders static architecture view
 * - WebGL-unavailable fallback renders SceneFallback cleanly
 */
export const accessibilityChecklist = [
  'single-h1',
  'skip-link-focus',
  'wcag21aa-axe-clean',
  'reduced-motion-static-fallback',
  'webgl-unavailable-fallback',
] as const;
