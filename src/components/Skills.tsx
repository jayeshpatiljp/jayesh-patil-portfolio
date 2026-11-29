import React from 'react';
import {
  coreCapabilities,
  technicalSkillGroups,
  type SystemLayerId,
} from '../data/resume';

interface SkillsProps {
  activeCapability: SystemLayerId;
  onSelectCapability: (id: SystemLayerId) => void;
}

export const Skills: React.FC<SkillsProps> = ({
  activeCapability,
  onSelectCapability,
}) => {
  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <div className="section-header">
        <div>
          <span className="section-kicker">System Capabilities</span>
          <h2 id="skills-heading" className="section-title">
            Connected Architecture &amp; Skills
          </h2>
        </div>
        <p className="section-subtitle">
          Select or hover any capability node to inspect its system role in the 3D cloud model. All details remain readable without interaction.
        </p>
      </div>

      <div className="capabilities-layout">
        <div className="capability-list" role="group" aria-label="Core capability nodes">
          {coreCapabilities.map((cap) => {
            const isSelected = cap.id === activeCapability;
            return (
              <button
                key={cap.id}
                type="button"
                className="capability-btn"
                aria-pressed={isSelected}
                onMouseEnter={() => onSelectCapability(cap.id)}
                onFocus={() => onSelectCapability(cap.id)}
                onClick={() => onSelectCapability(cap.id)}
              >
                <div className="capability-btn-top">
                  <span className="capability-name">{cap.title}</span>
                  <span className="capability-status">
                    {isSelected ? 'Focused Node' : 'Inspect Node'}
                  </span>
                </div>
                <p className="capability-desc">{cap.description}</p>
                <p className="capability-evidence">{cap.evidence}</p>
                <div className="capability-tags">
                  {cap.technologies.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <aside className="skills-matrix-card" aria-label="Full technical skills inventory">
          <h3 className="skills-matrix-title">Technical Skills Inventory</h3>
          {technicalSkillGroups.map((group) => (
            <div key={group.category} className="skill-group-item">
              <h4 className="skill-group-name">{group.category}</h4>
              <p className="skill-group-values">{group.items.join(' · ')}</p>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
};
