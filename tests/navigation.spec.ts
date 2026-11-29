/**
 * Responsive layout and navigation verification specification.
 * Executed via `npm run qa` (tests/run-qa.mjs) at 320px, 375px, 768px, 1024px, and 1440px.
 *
 * Verifies:
 * - Zero horizontal overflow across all five required viewport widths
 * - Tap targets >= 44px height on interactive buttons and navigation controls
 * - Desktop sidebar navigation and mobile drawer toggle reach every section
 * - Capability node selection updates active state
 * - Resume PDF (/resume.pdf), mailto:, and tel: links resolve accurately
 */
export const navigationChecklist = [
  'viewport-320-375-768-1024-1440',
  'desktop-sidebar-anchors',
  'mobile-drawer-navigation',
  'capability-node-selection',
  'resume-pdf-and-contact-links',
] as const;
