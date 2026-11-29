import React from 'react';
import { impactMetrics } from '../data/resume';

export const ImpactMetrics: React.FC = () => {
  return (
    <section id="impact" className="section-block" aria-labelledby="impact-heading">
      <div className="section-header">
        <div>
          <span className="section-kicker">Verified Outcomes</span>
          <h2 id="impact-heading" className="section-title">
            Production Impact
          </h2>
        </div>
        <p className="section-subtitle">
          Measurable cost, performance, reliability, and scale outcomes delivered across enterprise AWS and data platform operations.
        </p>
      </div>

      <div className="impact-grid">
        {impactMetrics.map((metric) => (
          <article key={metric.id} className="impact-card">
            <p className="impact-value">{metric.value}</p>
            <h3 className="impact-label">{metric.label}</h3>
            <p className="impact-context">{metric.context}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
