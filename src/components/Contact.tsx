import React from 'react';
import { profile } from '../data/resume';
import { DownloadIcon, MailIcon, PhoneIcon } from './Icons';

interface ContactProps {
  onFocusChange?: (focused: boolean) => void;
}

export const Contact: React.FC<ContactProps> = ({ onFocusChange }) => {
  return (
    <section id="contact" className="section-block" aria-labelledby="contact-heading">
      <div className="section-header">
        <div>
          <span className="section-kicker">Direct Channels</span>
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>
        </div>
        <p className="section-subtitle">
          Direct email, phone, and downloadable PDF resume for recruiters and engineering hiring managers.
        </p>
      </div>

      <div
        className="contact-card"
        onMouseEnter={() => onFocusChange?.(true)}
        onMouseLeave={() => onFocusChange?.(false)}
        onFocus={() => onFocusChange?.(true)}
        onBlur={() => onFocusChange?.(false)}
      >
        <div>
          <h3 className="contact-heading">
            Available for Senior Cloud &amp; Platform Engineering conversations
          </h3>
          <p className="contact-copy">
            Based in {profile.location}. Reach out directly by email or phone, or download the complete resume PDF for immediate review.
          </p>
        </div>

        <div className="contact-actions">
          <a
            href={`mailto:${profile.email}`}
            className="btn btn-primary"
            aria-label={`Send email to ${profile.email}`}
          >
            <MailIcon size={16} />
            <span>{profile.email}</span>
          </a>

          <a
            href={profile.phoneHref}
            className="btn btn-secondary"
            aria-label={`Call ${profile.phone}`}
          >
            <PhoneIcon size={16} />
            <span>{profile.phone}</span>
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Jayesh_Patil_Senior_Cloud_Engineer_Resume.pdf"
            className="btn btn-accent"
            aria-label="Download Resume (PDF) — Jayesh Patil (opens in new tab)"
          >
            <DownloadIcon size={16} />
            <span>Download Resume (PDF)</span>
          </a>
        </div>
      </div>

      <footer className="footer-note">
        <span>
          {profile.name} · {profile.title} · {profile.location}
        </span>
        <span>All role dates, certifications, and metrics sourced directly from resume.</span>
      </footer>
    </section>
  );
};
