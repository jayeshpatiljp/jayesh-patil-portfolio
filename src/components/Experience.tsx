import React, { useEffect, useRef } from 'react';
import { experiences, type ExperienceLayerId } from '../data/resume';

interface ExperienceProps {
  activeExperience: ExperienceLayerId;
  onActiveExperienceChange: (id: ExperienceLayerId) => void;
}

export const Experience: React.FC<ExperienceProps> = ({
  activeExperience,
  onActiveExperienceChange,
}) => {
  const cardRefs = useRef<Record<ExperienceLayerId, HTMLElement | null>>({
    alight: null,
    wipro: null,
    kakade: null,
  });

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-exp-id') as ExperienceLayerId | null;
          if (id) onActiveExperienceChange(id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.45, 0.75],
      }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onActiveExperienceChange]);

  return (
    <section id="experience" className="section-block" aria-labelledby="experience-heading">
      <div className="section-header">
        <div>
          <span className="section-kicker">Career Progression</span>
          <h2 id="experience-heading" className="section-title">
            Professional Experience
          </h2>
        </div>
        <p className="section-subtitle">
          Progression from foundational R&amp;D and IT infrastructure into enterprise Hadoop/big data administration, AWS DevOps, cloud architecture, and offshore technical leadership.
        </p>
      </div>

      <div className="timeline-list">
        {experiences.map((exp) => {
          const isActive = exp.id === activeExperience;
          return (
            <article
              key={exp.id}
              ref={(el) => {
                cardRefs.current[exp.id] = el;
              }}
              data-exp-id={exp.id}
              className={`timeline-card ${isActive ? 'timeline-card--active' : ''}`}
            >
              <span className="timeline-layer-tag">{exp.layerLabel}</span>
              <div className="timeline-top">
                <h3 className="timeline-role">{exp.role}</h3>
                <span className="timeline-period">{exp.period}</span>
              </div>
              <p className="timeline-company">
                {exp.company}, {exp.location}
              </p>
              <p className="timeline-summary">{exp.summary}</p>
              <ul className="timeline-bullets">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="timeline-stack" aria-label={`Technologies used at ${exp.company}`}>
                {exp.stack.map((tech) => (
                  <span key={tech} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
