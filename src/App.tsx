import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Hero } from './components/Hero';
import { ImpactMetrics } from './components/ImpactMetrics';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import {
  navSections,
  type ExperienceLayerId,
  type SystemLayerId,
} from './data/resume';

const CloudSceneViewport = lazy(() =>
  import('./scene/CloudSceneViewport').then((mod) => ({
    default: mod.CloudSceneViewport,
  }))
);

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function getInitialCompactViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 767px)').matches;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const App: React.FC = () => {
  const [activeCapability, setActiveCapability] =
    useState<SystemLayerId>('cloud-architecture');
  const [activeExperience, setActiveExperience] =
    useState<ExperienceLayerId>('alight');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [contactFocused, setContactFocused] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    getInitialReducedMotion
  );
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(
    getInitialCompactViewport
  );
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [sceneHydrated, setSceneHydrated] = useState<boolean>(false);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewportMq = window.matchMedia('(max-width: 767px)');

    const syncMotion = () => setReducedMotion(motionMq.matches);
    const syncViewport = () => setIsCompactViewport(viewportMq.matches);

    syncMotion();
    syncViewport();

    motionMq.addEventListener('change', syncMotion);
    viewportMq.addEventListener('change', syncViewport);

    let idleId: number | undefined;
    let timerId: number | undefined;
    const hydrateScene = () => {
      if (!viewportMq.matches && !motionMq.matches) {
        setWebglSupported(detectWebGLSupport());
      }
      setSceneHydrated(true);
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(hydrateScene, { timeout: 450 });
    } else {
      timerId = globalThis.setTimeout(hydrateScene, 120);
    }

    return () => {
      motionMq.removeEventListener('change', syncMotion);
      viewportMq.removeEventListener('change', syncViewport);
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) {
        globalThis.clearTimeout(timerId);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = navSections.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showFullWorld3D =
    sceneHydrated && webglSupported && !isCompactViewport && !reducedMotion;

  const activeNavIndex = Math.max(
    0,
    navSections.findIndex((s) => s.id === activeSection)
  );
  const activeNavLabel = navSections[activeNavIndex]?.label ?? 'Overview';

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Full-viewport persistent 3D spatial world on desktop */}
      {showFullWorld3D && (
        <Suspense fallback={null}>
          <CloudSceneViewport
            activeCapability={activeCapability}
            activeExperience={activeExperience}
            activeSection={activeSection}
            contactFocused={contactFocused}
            onSelectCapability={setActiveCapability}
            onWebGLFailure={() => setWebglSupported(false)}
          />
        </Suspense>
      )}

      <div className="app-shell">
        <Sidebar activeSection={activeSection} />

        <main id="main-content" className="main-content" tabIndex={-1}>
          <div className="main-inner">
            <Hero
              activeCapability={activeCapability}
              onSelectCapability={setActiveCapability}
              reducedMotion={reducedMotion}
              isCompactViewport={isCompactViewport}
              webglSupported={webglSupported}
              showFullWorld3D={showFullWorld3D}
            />
            <ImpactMetrics />
            <Skills
              activeCapability={activeCapability}
              onSelectCapability={setActiveCapability}
            />
            <Experience
              activeExperience={activeExperience}
              onActiveExperienceChange={setActiveExperience}
            />
            <Credentials reducedMotion={reducedMotion} />
            <Contact onFocusChange={setContactFocused} />
          </div>
        </main>
      </div>

      {/* Subtle desktop spatial chapter indicator */}
      {showFullWorld3D && (
        <div className="spatial-hud-pill" aria-hidden="true">
          <span className="scene-badge-indicator" />
          <span>
            Zone 0{activeNavIndex + 1} · {activeNavLabel}
          </span>
        </div>
      )}
    </>
  );
};

export default App;
