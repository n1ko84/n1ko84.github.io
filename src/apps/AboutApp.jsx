import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { playClick } from '../utils/soundFx';

export default function AboutApp({ onOpenApp }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    playClick();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="readme-wrap bevel-in">
      <div className="readme-hero">
        <div className="readme-avatar">
          {PROFILE.avatar ? (
            <img src={PROFILE.avatar} alt={`${PROFILE.name} profile picture`} className="readme-avatar-img" />
          ) : (
            <span aria-hidden="true">{PROFILE.name.slice(0, 1).toUpperCase()}</span>
          )}
        </div>
        <div>
          <h1 className="readme-name">{PROFILE.name}</h1>
          <p className="readme-role">{PROFILE.tagline}</p>
          <p style={{ margin: '4px 0 0', fontSize: '11.5px', color: 'var(--win-text-muted)' }}>
            {PROFILE.headline} • {PROFILE.location}
          </p>
        </div>
      </div>

      {PROFILE.bio.map((paragraph, idx) => (
        <p key={idx} className="readme-p">
          {paragraph}
        </p>
      ))}

      <div className="quick-actions-row">
        <button type="button" className="win-btn win-btn-primary" onClick={() => onOpenApp('projects')}>
          Browse Projects
        </button>
        <button type="button" className="win-btn" onClick={() => onOpenApp('studio3d')}>
          3D_Studio.exe
        </button>
        <button type="button" className="win-btn" onClick={() => onOpenApp('gallery')}>
          Art Gallery
        </button>
        <button type="button" className="win-btn" onClick={() => onOpenApp('paint')}>
          Paint
        </button>
        <button type="button" className="win-btn" onClick={() => onOpenApp('synth')}>
          WinSynth
        </button>
      </div>

      <div className="readme-section-title">01 // SYSTEM PROFILE &amp; QUICK FACTS</div>
      <div className="facts-table">
        {PROFILE.facts.map((fact) => (
          <div key={fact.label} className="facts-row">
            <span className="facts-key">{fact.label}</span>
            <span className={`facts-val ${fact.accent ? 'is-accent' : ''}`}>{fact.value}</span>
          </div>
        ))}
      </div>

      <div className="readme-section-title">02 // CURRENTLY INTO (/NOW)</div>
      <div className="now-grid">
        {PROFILE.now.map((item) => (
          <div key={item.label} className="now-card">
            <strong>{item.label}</strong>
            <span>{item.value}</span>
          </div>
        ))}
      </div>

      <div className="readme-section-title">03 // SKILLS &amp; ENVIRONMENT</div>
      <div className="skills-grid">
        {Object.entries(PROFILE.skills).map(([group, tools]) => (
          <div key={group} className="skill-group">
            <h4>{group}</h4>
            <div className="chip-list">
              {tools.map((tool) => (
                <span key={tool} className="retro-chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="readme-section-title">04 // CERTIFICATIONS</div>
      <div className="now-grid">
        {PROFILE.certifications.map((cert) => (
          <div key={`${cert.issuer}-${cert.title}`} className="now-card">
            <strong>{cert.issuer}</strong>
            <span>{cert.title}</span>
          </div>
        ))}
      </div>

      <div className="readme-section-title">05 // CONTACT &amp; LINKS</div>
      <p className="readme-p" style={{ marginBottom: '8px' }}>
        {PROFILE.availability}
      </p>
      <div className="quick-actions-row">
        <a
          href={`mailto:${PROFILE.email}`}
          className="win-btn win-btn-primary"
          style={{ textDecoration: 'none' }}
          onClick={() => playClick()}
        >
          Send Email
        </a>
        <button type="button" className="win-btn" onClick={handleCopyEmail}>
          {copied ? `Copied: ${PROFILE.email}` : `Copy (${PROFILE.email})`}
        </button>
        {PROFILE.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="win-btn"
            style={{ textDecoration: 'none' }}
            onClick={() => playClick()}
          >
            {s.label} ↗
          </a>
        ))}
      </div>

      <div className="readme-footer">{PROFILE.footerNote}</div>
    </div>
  );
}
