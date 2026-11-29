import React from 'react';
import {
  coreCapabilities,
  profile,
  type SystemLayerId,
} from '../data/resume';
import { ArrowDownIcon, DownloadIcon, MailIcon } from './Icons';
import { SceneFallback } from './SceneFallback';

interface HeroProps {
  activeCapability: SystemLayerId;
  onSelectCapability: (id: SystemLayerId) => void;
  reducedMotion: boolean;
  isCompactViewport: boolean;
  webglSupported: boolean;
  showFullWorld3D: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  activeCapability,
  onSelectCapability,
  reducedMotion,
  isCompactViewport,
  webglSupported,
  showFullWorld3D,
}) => {
  const activeItem =
    coreCapabilities.find((item) => item.id === activeCapability) ?? coreCapabilities[0];

  return (
    <section id="hero" className="section-block section-hero" aria-labelledby="hero-heading">
      <div className="hero-grid">
        <div className="hero-editorial-panel">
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

        {/* Open 3D Spatial Framing on desktop; static architecture card on fallback/mobile */}
        {showFullWorld3D ? (
          <div className="hero-spatial-window" aria-hidden="true">
            <div className="scene-hud-top">
              <span className="scene-badge">
                <span className="scene-badge-indicator" />
                <span>Cloud Systems in Motion</span>
              </span>
              <span className="scene-badge">{activeItem.nodeLabel}</span>
            </div>
            <div className="scene-hud-bottom">
              <span>Scroll to traverse 6 cloud zones</span>
              <span>Interactive 3D Environment</span>
            </div>
          </div>
        ) : (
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

            <div className="scene-hud-bottom">
              <span>5-Layer Cloud Architecture Core</span>
              <span>Interactive HTML Controls</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
