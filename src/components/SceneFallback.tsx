import React from 'react';
import { coreCapabilities, type SystemLayerId } from '../data/resume';

interface SceneFallbackProps {
  activeCapability: SystemLayerId;
  reason?: 'static' | 'reduced-motion' | 'webgl-unavailable' | 'mobile';
}

export const SceneFallback: React.FC<SceneFallbackProps> = ({
  activeCapability,
  reason = 'static',
}) => {
  const activeItem =
    coreCapabilities.find((item) => item.id === activeCapability) ?? coreCapabilities[0];

  const badgeText =
    reason === 'webgl-unavailable'
      ? 'Static Architecture Diagram (WebGL Unavailable)'
      : reason === 'reduced-motion'
      ? 'Static Architecture View (Reduced Motion)'
      : reason === 'mobile'
      ? 'Compact System Architecture View'
      : 'Cloud Systems Architecture';

  return (
    <div className="fallback-visual" aria-hidden="true">
      <svg
        width="260"
        height="72"
        viewBox="0 0 260 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ marginBottom: 4 }}
      >
        <ellipse
          cx="130"
          cy="36"
          rx="116"
          ry="24"
          stroke="#177AC3"
          strokeOpacity="0.28"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="130"
          cy="36"
          rx="84"
          ry="16"
          stroke="#85DED4"
          strokeWidth="1.5"
        />
        <circle cx="130" cy="36" r="10" fill="#177AC3" fillOpacity="0.16" stroke="#177AC3" />
        <circle cx="130" cy="36" r="4" fill="#177AC3" />
        <circle cx="38" cy="36" r="4" fill="#85DED4" stroke="#263B48" />
        <circle cx="222" cy="36" r="4" fill="#85DED4" stroke="#263B48" />
      </svg>

      <div className="fallback-stack">
        {coreCapabilities.map((layer, idx) => {
          const isActive = layer.id === activeCapability;
          return (
            <div
              key={layer.id}
              className={`fallback-layer ${isActive ? 'fallback-layer--active' : ''}`}
            >
              <span>
                0{idx + 1} · {layer.title}
              </span>
              <span
                className="fallback-layer-dot"
                style={{
                  backgroundColor: isActive ? '#177AC3' : '#C8CED0',
                }}
              />
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 6,
          fontSize: '0.75rem',
          color: '#435865',
          textAlign: 'center',
        }}
      >
        {badgeText} · Focused: <strong>{activeItem.title}</strong>
      </div>
    </div>
  );
};
