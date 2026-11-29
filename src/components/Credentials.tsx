import React, { useState } from 'react';
import { credentials } from '../data/resume';

interface CredentialsProps {
  reducedMotion: boolean;
}

export const Credentials: React.FC<CredentialsProps> = ({ reducedMotion }) => {
  const [motionPaused, setMotionPaused] = useState(false);
  const isPaused = reducedMotion || motionPaused;

  const primaryCert = credentials[0];

  return (
    <section id="credentials" className="section-block" aria-labelledby="credentials-heading">
      <div className="section-header">
        <div>
          <span className="section-kicker">Certification &amp; Education</span>
          <h2 id="credentials-heading" className="section-title">
            Credentials
          </h2>
        </div>
        <p className="section-subtitle">
          Industry-recognized cloud architecture validation paired with formal mechanical and engineering education.
        </p>
      </div>

      <div className="credentials-grid">
        <div className="credential-cards">
          {credentials.map((cred) => (
            <article key={cred.id} className="credential-card">
              <span className="credential-kind">{cred.kind}</span>
              <h3 className="credential-title">{cred.title}</h3>
              <p className="credential-meta">
                {cred.institution}
                {cred.period ? ` · ${cred.period}` : ''}
              </p>
              <p className="credential-detail">{cred.detail}</p>
            </article>
          ))}
        </div>

        <div className="credential-plaque-panel">
          <div
            className={`plaque-3d-card ${isPaused ? 'plaque-3d-card--paused' : ''}`}
            aria-label="Verified AWS Certification Plaque"
          >
            <div className="plaque-badge-line">
              <span>Verified Cloud Credential</span>
              <span>AWS</span>
            </div>
            <h3 className="plaque-title">{primaryCert.title}</h3>
            <p className="plaque-sub">{primaryCert.institution}</p>
            <p className="plaque-sub" style={{ marginTop: 12, color: 'var(--ink-muted)' }}>
              Cloud Architecture · Security Compliance · Cost Optimization · High Availability
            </p>
          </div>

          <div className="plaque-controls">
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {reducedMotion
                ? 'Static view (reduced motion active)'
                : isPaused
                ? 'Plaque motion paused'
                : 'Subtle plaque motion active'}
            </span>
            {!reducedMotion && (
              <button
                type="button"
                className="btn btn-secondary"
                style={{ minHeight: 44, padding: '6px 14px', fontSize: '0.82rem' }}
                onClick={() => setMotionPaused((prev) => !prev)}
                aria-pressed={motionPaused}
              >
                {motionPaused ? 'Resume Motion' : 'Pause Motion'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
