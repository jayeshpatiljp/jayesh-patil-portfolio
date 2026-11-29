import React, { Suspense, lazy } from 'react';
import {
  coreCapabilities,
  profile,
  type ExperienceLayerId,
  type SystemLayerId,
} from '../data/resume';
import { ArrowDownIcon, DownloadIcon, MailIcon } from './Icons';
import { SceneFallback } from './SceneFallback';

const CloudSceneViewport = lazy(() =>
  import('../scene/CloudSceneViewport').then((mod) => ({ default: mod.CloudSceneViewport }))
);

interface HeroProps {
  activeCapability: SystemLayerId;
  activeExperience: ExperienceLayerId;
  activeSection: string;
  onSelectCapability: (id: SystemLayerId) => void;
  reducedMotion: boolean;
  isCompactViewport: boolean;
  webglSupported: boolean;
  sceneHydrated: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  activeCapability,
  activeExperience,
  activeSection,
  onSelectCapability,
  reducedMotion,
  isCompactViewport,
  webglSupported,
  sceneHydrated,
}) => {
  const activeItem =
    coreCapabilities.find((item) => item.id === activeCapability) ?? coreCapabilities[0];

  const shouldRender3D =
    sceneHydrated && webglSupported && !isCompactViewport && !reducedMotion;

  return (
    <section id="hero" className="section-block" aria-labelledby="hero-heading">
      <div className="hero-grid">
        <div>
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{profile.subtitles.join(' · ')}</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {profile.headline}
          </h1>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Jayesh_Patil_Senior_Cloud_Engineer_Resume.pdf"
              className="btn btn-primary"
              aria-label="Download Resume — Jayesh Patil PDF (opens in new tab)"
            >
              <DownloadIcon size={16} />
              <span>Download Resume</span>
            </a>

            <a href="#contact" className="btn btn-accent">
              <MailIcon size={16} />
              <span>Contact Me</span>
            </a>

            <a href="#experience" className="btn btn-secondary">
              <ArrowDownIcon size={16} />
              <span>Career Timeline</span>
            </a>
          </div>

          <div className="hero-layers-strip" aria-label="Five cloud system layers">
            {coreCapabilities.map((layer) => (
              <button
                key={layer.id}
                type="button"
                className="hero-layer-pill"
                onClick={() => onSelectCapability(layer.id)}
                aria-pressed={activeCapability === layer.id}
                style={{
                  cursor: 'pointer',
                  borderColor: activeCapability === layer.id ? 'var(--accent-blue)' : undefined,
                  backgroundColor:
                    activeCapability === layer.id ? 'var(--accent-blue-soft)' : undefined,
                }}
              >
                {layer.title}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`scene-stage ${isCompactViewport ? 'scene-stage--compact' : ''}`}
          aria-hidden="true"
        >
          <div className="scene-hud-top">
            <span className="scene-badge">
              <span className="scene-badge-indicator" />
              <span>Cloud Systems in Motion</span>
            </span>
            <span className="scene-badge">{activeItem.nodeLabel}</span>
          </div>

          {shouldRender3D ? (
            <Suspense
              fallback={
                <SceneFallback activeCapability={activeCapability} reason="static" />
              }
            >
              <CloudSceneViewport
                activeCapability={activeCapability}
                activeExperience={activeExperience}
                activeSection={activeSection}
                onSelectCapability={onSelectCapability}
              />
            </Suspense>
          ) : (
            <SceneFallback
              activeCapability={activeCapability}
              reason={
                !webglSupported
                  ? 'webgl-unavailable'
                  : reducedMotion
                  ? 'reduced-motion'
                  : isCompactViewport
                  ? 'mobile'
                  : 'static'
              }
            />
          )}

          <div className="scene-hud-bottom">
            <span>5-Layer Cloud Architecture Core</span>
            <span>Interactive HTML Controls</span>
          </div>
        </div>
      </div>
    </section>
  );
};
