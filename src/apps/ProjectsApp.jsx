import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { playClick } from '../utils/soundFx';

const CATEGORIES = ['All', 'Apps & Java', 'Systems & Net', '3D & Web'];

function ProjectBanner({ styleType, accent }) {
  if (styleType === 'willem') {
    return (
      <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="100" fill="#c6e626" />
        <rect x="16" y="14" width="144" height="72" rx="8" fill="#111014" />
        <circle cx="34" cy="32" r="5" fill="#c6e626" />
        <text x="46" y="36" fill="#f4f2ee" fontFamily="monospace" fontWeight="bold" fontSize="13">WILLEM</text>
        <rect x="28" y="48" width="112" height="7" rx="3" fill="#c6e626" opacity="0.9" />
        <rect x="28" y="61" width="80" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
        <rect x="174" y="18" width="90" height="64" rx="8" fill="rgba(17,16,20,0.14)" stroke="#111014" strokeWidth="2" />
        <circle cx="219" cy="44" r="14" fill="#111014" />
        <circle cx="215" cy="42" r="3" fill="#c6e626" />
        <circle cx="223" cy="42" r="3" fill="#c6e626" />
        <text x="188" y="73" fill="#111014" fontFamily="monospace" fontWeight="bold" fontSize="9">FOCUS NUDGE</text>
      </svg>
    );
  }
  if (styleType === 'netrack') {
    return (
      <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="100" fill="#ffe600" />
        <line x1="62" y1="52" x2="140" y2="28" stroke="#111" strokeWidth="3" />
        <line x1="140" y1="28" x2="218" y2="54" stroke="#ff3366" strokeWidth="3" />
        <line x1="62" y1="52" x2="218" y2="54" stroke="#0080ff" strokeWidth="2.5" strokeDasharray="5 3" />
        <rect x="34" y="38" width="56" height="32" fill="#00d4ff" stroke="#111" strokeWidth="3" />
        <rect x="112" y="14" width="56" height="32" fill="#ff3366" stroke="#111" strokeWidth="3" />
        <rect x="190" y="40" width="56" height="32" fill="#ffffff" stroke="#111" strokeWidth="3" />
        <circle cx="46" cy="48" r="3" fill="#111" />
        <circle cx="124" cy="24" r="3" fill="#ffe600" />
        <circle cx="202" cy="50" r="3" fill="#22c55e" />
        <text x="86" y="90" fill="#111" fontFamily="monospace" fontWeight="bold" fontSize="11">NETRACK 3D // VLAN</text>
      </svg>
    );
  }
  if (styleType === 'arch') {
    return (
      <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="100" fill="#0f172a" />
        <polygon points="72,18 98,78 82,78 72,56 62,78 46,78" fill="#1793d1" />
        <rect x="122" y="18" width="136" height="64" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
        <rect x="122" y="18" width="136" height="14" fill="#1793d1" />
        <text x="132" y="49" fill="#58e1ff" fontFamily="monospace" fontSize="11">$ hyprland --wayland</text>
        <text x="132" y="66" fill="#94a3b8" fontFamily="monospace" fontSize="10">yay -Syu // dotfiles</text>
      </svg>
    );
  }
  if (styleType === 'network') {
    return (
      <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="100" fill="#071e26" />
        <line x1="66" y1="50" x2="140" y2="50" stroke="#2dd4bf" strokeWidth="2.5" />
        <line x1="140" y1="50" x2="214" y2="30" stroke="#2dd4bf" strokeWidth="2.5" />
        <line x1="140" y1="50" x2="214" y2="72" stroke="#38bdf8" strokeWidth="2.5" />
        <circle cx="66" cy="50" r="16" fill="#0d9488" stroke="#99f6e4" strokeWidth="2" />
        <circle cx="140" cy="50" r="18" fill="#115e59" stroke="#2dd4bf" strokeWidth="2" />
        <rect x="198" y="18" width="38" height="22" rx="3" fill="#164e63" stroke="#5ce1e6" strokeWidth="1.5" />
        <rect x="198" y="60" width="38" height="22" rx="3" fill="#164e63" stroke="#5ce1e6" strokeWidth="1.5" />
        <text x="58" y="54" fill="#fff" fontFamily="monospace" fontWeight="bold" fontSize="10">R1</text>
        <text x="132" y="54" fill="#fff" fontFamily="monospace" fontWeight="bold" fontSize="10">R2</text>
        <text x="206" y="33" fill="#ccfbf1" fontFamily="monospace" fontSize="9">/26</text>
        <text x="206" y="75" fill="#ccfbf1" fontFamily="monospace" fontSize="9">/24</text>
      </svg>
    );
  }
  if (styleType === 'java') {
    return (
      <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="100" fill="#1b1412" />
        <rect x="20" y="14" width="240" height="72" fill="#271e1b" stroke="#f59e0b" strokeWidth="2" />
        <text x="34" y="36" fill="#fbbf24" fontFamily="monospace" fontWeight="bold" fontSize="12">class Payroll extends Staff</text>
        <text x="34" y="55" fill="#fed7aa" fontFamily="monospace" fontSize="11">calcSalary() -&gt; netPay</text>
        <rect x="34" y="66" width="90" height="8" fill="#ea580c" />
        <rect x="132" y="66" width="60" height="8" fill="#f59e0b" />
      </svg>
    );
  }
  if (styleType === 'inventory') {
    return (
      <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="100" fill="#14112b" />
        <rect x="22" y="16" width="236" height="68" fill="#1e1a40" stroke="#818cf8" strokeWidth="2" />
        <rect x="22" y="16" width="236" height="16" fill="#4338ca" />
        <text x="32" y="28" fill="#fff" fontFamily="monospace" fontWeight="bold" fontSize="10">ICT INVENTORY // MYSQL</text>
        <rect x="32" y="42" width="62" height="28" fill="#10b981" opacity="0.85" />
        <rect x="104" y="42" width="62" height="28" fill="#f59e0b" opacity="0.85" />
        <rect x="176" y="42" width="68" height="28" fill="#6366f1" opacity="0.85" />
        <text x="41" y="60" fill="#06281c" fontFamily="monospace" fontWeight="bold" fontSize="10">WORKING</text>
        <text x="114" y="60" fill="#2c1902" fontFamily="monospace" fontWeight="bold" fontSize="10">REPAIR</text>
        <text x="190" y="60" fill="#eef2ff" fontFamily="monospace" fontWeight="bold" fontSize="10">SERIAL</text>
      </svg>
    );
  }
  if (styleType === 'pihole') {
    return (
      <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="100" fill="#071a12" />
        <circle cx="72" cy="50" r="24" fill="#ef4444" stroke="#fca5a5" strokeWidth="2" />
        <circle cx="72" cy="50" r="10" fill="#071a12" />
        <rect x="118" y="22" width="136" height="56" fill="#0d291d" stroke="#22c55e" strokeWidth="2" />
        <text x="128" y="44" fill="#4ade80" fontFamily="monospace" fontWeight="bold" fontSize="11">PI-HOLE // DOCKER</text>
        <text x="128" y="62" fill="#86efac" fontFamily="monospace" fontSize="10">DNS BLOCKED: 34.8%</text>
      </svg>
    );
  }
  // Default: retro OS banner
  return (
    <svg viewBox="0 0 280 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <rect width="280" height="100" fill={accent || '#008080'} />
      <rect x="26" y="16" width="140" height="68" fill="#c0c0c0" stroke="#000" strokeWidth="2" />
      <rect x="28" y="18" width="136" height="14" fill="#000080" />
      <rect x="112" y="34" width="140" height="54" fill="#d4d0c8" stroke="#000" strokeWidth="2" />
      <rect x="114" y="36" width="136" height="14" fill="#1084d0" />
      <rect x="124" y="58" width="60" height="6" fill="#008080" />
      <rect x="124" y="70" width="90" height="6" fill="#555" />
    </svg>
  );
}

export default function ProjectsApp({ onInspect3D }) {
  const [category, setCategory] = useState('All');

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const folderPath =
    category === 'All'
      ? 'C:\\Niko\\Projects\\'
      : `C:\\Niko\\Projects\\${category.replace(/\s+/g, '_')}\\`;

  return (
    <>
      <div className="explorer-toolbar">
        <span style={{ fontSize: '11.5px', fontWeight: 700 }}>Address:</span>
        <div className="explorer-address bevel-in">{folderPath}</div>
        <span className="retro-chip">{filtered.length} item(s)</span>
      </div>

      <div className="explorer-split">
        <aside className="explorer-sidebar bevel-in">
          <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', fontWeight: 700, marginBottom: '6px', color: 'var(--win-text-muted)' }}>
            FOLDERS
          </div>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`folder-tree-btn ${category === cat ? 'is-active' : ''}`}
              onClick={() => {
                playClick();
                setCategory(cat);
              }}
            >
              <span>▸</span>
              <span>{cat}</span>
            </button>
          ))}
        </aside>

        <div className="explorer-main bevel-in">
          <div className="projects-grid">
            {filtered.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-thumb">
                  <ProjectBanner styleType={project.previewStyle} accent={project.accent} />
                  {project.badge && <span className="project-badge">{project.badge}</span>}
                </div>
                <div className="project-body">
                  <div className="project-title-row">
                    <h3>{project.title}</h3>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <div className="project-role">{project.role}</div>
                  <p className="project-desc">{project.description}</p>
                  <div className="chip-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="retro-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.modelId && (
                      <button
                        type="button"
                        className="win-btn win-btn-primary"
                        style={{ minHeight: '22px', fontSize: '11px' }}
                        onClick={() => {
                          playClick();
                          onInspect3D(project.modelId);
                        }}
                      >
                        Inspect in 3D
                      </button>
                    )}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="win-btn"
                        style={{ minHeight: '22px', fontSize: '11px', textDecoration: 'none' }}
                        onClick={() => playClick()}
                      >
                        GitHub ↗
                      </a>
                    ) : (
                      project.statusNote && (
                        <span className="retro-chip" style={{ fontWeight: 600 }}>
                          {project.statusNote}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
