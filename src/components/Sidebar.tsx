import React, { useState } from 'react';
import { navSections, profile, technicalSkillGroups } from '../data/resume';
import { DownloadIcon, MailIcon, MapPinIcon, PhoneIcon } from './Icons';

interface SidebarProps {
  activeSection: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Persistent Left Rail */}
      <aside className="sidebar-rail" aria-label="Identity and quick navigation">
        <div className="sidebar-identity">
          <div className="sidebar-monogram" aria-hidden="true">
            JP
          </div>
          <p className="sidebar-name">{profile.name}</p>
          <p className="sidebar-role">{profile.title}</p>
          <p className="sidebar-location">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <MapPinIcon size={14} />
              {profile.location}
            </span>
          </p>

          <ul className="sidebar-contact-list" aria-label="Direct contact details">
            <li>
              <a
                className="sidebar-contact-link"
                href={`mailto:${profile.email}`}
                aria-label={`Email Jayesh Patil at ${profile.email}`}
              >
                <MailIcon size={15} />
                <span>{profile.email}</span>
              </a>
            </li>
            <li>
              <a
                className="sidebar-contact-link"
                href={profile.phoneHref}
                aria-label={`Call Jayesh Patil at ${profile.phone}`}
              >
                <PhoneIcon size={15} />
                <span>{profile.phone}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="sidebar-actions">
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
          <a href="#contact" className="btn btn-secondary">
            <MailIcon size={16} />
            <span>Contact Me</span>
          </a>
        </div>

        <nav aria-label="Section navigation">
          <p className="sidebar-heading">Portfolio Sections</p>
          <ul className="sidebar-nav-list">
            {navSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="sidebar-nav-link"
                  aria-current={activeSection === section.id ? 'true' : undefined}
                >
                  <span>{section.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-skills" aria-label="Skills summary">
          <p className="sidebar-heading">Core Capability Profile</p>
          <ul className="skill-dot-list">
            {technicalSkillGroups.map((group) => (
              <li key={group.category} className="skill-dot-row">
                <span>{group.category}</span>
                <span
                  className="skill-dots"
                  role="img"
                  aria-label={`${group.category} proficiency ${group.level} out of 5`}
                >
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      className={`skill-dot ${dot <= group.level ? 'skill-dot--filled' : ''}`}
                    />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Mobile Compact Sticky Header */}
      <header className="mobile-topbar">
        <div className="mobile-brand">
          <span className="mobile-name">{profile.name}</span>
          <span className="mobile-role">{profile.title}</span>
        </div>

        <div className="mobile-header-actions">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Jayesh_Patil_Senior_Cloud_Engineer_Resume.pdf"
            className="btn btn-primary"
            style={{ padding: '8px 12px', fontSize: '0.82rem' }}
            aria-label="Download Resume PDF"
          >
            <DownloadIcon size={14} />
            <span>Resume</span>
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-profile-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div id="mobile-profile-drawer" className="mobile-drawer" aria-label="Mobile profile and navigation">
          <nav aria-label="Mobile section navigation">
            <ul className="mobile-nav-grid">
              {navSections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="sidebar-nav-link"
                    aria-current={activeSection === section.id ? 'true' : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              paddingTop: 12,
              borderTop: '1px solid var(--line-subtle)',
              fontSize: '0.85rem',
            }}
          >
            <a className="sidebar-contact-link" href={`mailto:${profile.email}`}>
              <MailIcon size={14} />
              <span>{profile.email}</span>
            </a>
            <a className="sidebar-contact-link" href={profile.phoneHref}>
              <PhoneIcon size={14} />
              <span>{profile.phone}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
