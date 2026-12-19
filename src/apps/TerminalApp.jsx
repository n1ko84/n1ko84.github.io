import React, { useEffect, useRef, useState } from 'react';
import { COLOR_SCHEMES, PROFILE, PROJECTS, WALLPAPERS } from '../data/portfolioData';
import { playClick, playError } from '../utils/soundFx';

const COMMAND_LIST = [
  'help',
  'neofetch',
  'about',
  'ls',
  'projects',
  'skills',
  'certs',
  'open',
  'theme',
  'scheme',
  'screensaver',
  'crt',
  'contact',
  'cowsay',
  'matrix',
  'whoami',
  'date',
  'clear',
];

const INITIAL_LINES = [
  { text: `${PROFILE.osName} Terminal Shell ${PROFILE.osVersion}`, tone: 'accent' },
  { text: `Welcome, visitor! Type "help" for commands or "neofetch" for system info.`, tone: 'dim' },
  { text: `Tip: Try "open 3d", "scheme cyber", "theme clouds", or "screensaver"`, tone: 'dim' },
  { text: '' },
];

export default function TerminalApp({
  onOpenApp,
  onChangeWallpaper,
  onChangeColorScheme,
  onLaunchScreensaver,
  onToggleCrt,
  crtEnabled,
  wallpaper,
  colorScheme,
}) {
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [phosphor, setPhosphor] = useState('green');

  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newLines) => {
    setLines((prev) => [...prev, ...newLines]);
  };

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    const promptLine = { text: `visitor@${PROFILE.handle}-os:~$ ${trimmed}`, tone: 'accent' };

    if (!trimmed) {
      appendLines([promptLine]);
      return;
    }

    setHistory((prev) => [trimmed, ...prev.slice(0, 40)]);
    setHistoryIdx(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const argStr = args.join(' ');

    if (cmd === 'clear' || cmd === 'cls') {
      setLines([]);
      playClick();
      return;
    }

    const out = [promptLine];

    switch (cmd) {
      case 'help':
        out.push(
          { text: 'Available commands:', tone: 'warn' },
          { text: '  neofetch        System & creative profile card' },
          { text: '  about           Read bio + current obsessions' },
          { text: '  ls              List desktop apps & files' },
          { text: '  projects        Browse featured dev / 3D / design work' },
          { text: '  skills          List tools & disciplines' },
          { text: '  certs           List certifications' },
          { text: '  open <app>      Launch: readme | 3d | projects | gallery | paint | synth | display' },
          { text: '  scheme <name>   OS Color Scheme: classic | lilac | cyber | peach' },
          { text: '  theme <name>    Wallpaper: xp | win95 | meadow | clouds | wave | space | teal | tiles' },
          { text: '  screensaver     Launch retro screensaver immediately' },
          { text: '  crt             Toggle CRT scanline overlay' },
          { text: '  contact         Show email & social links' },
          { text: '  cowsay <msg>    Classic retro ASCII cow' },
          { text: '  matrix          Trigger phosphor code rain burst' },
          { text: '  clear           Clear terminal screen' },
        );
        break;

      case 'neofetch':
        out.push(
          { text: '   __________________      niko@portfolio', tone: 'accent' },
          { text: '  |  ______________  |     ------------------------------' },
          { text: '  | |  niko@arch$  | |     OS:       ' + PROFILE.osName + ' (Arch / Fedora / Win)' },
          { text: '  | |  DEV + 3DWEB | |     Roles:    ' + PROFILE.tagline },
          { text: '  | |______________| |     Editor:   Neovim / VS Code' },
          { text: '  |__________________|     Studying: Computer Science' },
          { text: '      _[________]_         Scheme:   ' + colorScheme + ' / ' + wallpaper + (crtEnabled ? ' (CRT)' : '') },
          { text: '  ___/____________\\___     Location: ' + PROFILE.location },
          { text: '  [::::::::::::::::::]     Home:     ' + PROFILE.website },
        );
        break;

      case 'about':
        PROFILE.bio.forEach((p) => out.push({ text: p }));
        out.push({ text: '' }, { text: 'Quick Facts:', tone: 'warn' });
        PROFILE.facts.forEach((f) => out.push({ text: `  ${f.label.padEnd(11)} ${f.value}` }));
        out.push({ text: '' }, { text: 'Currently into:', tone: 'warn' });
        PROFILE.now.forEach((item) => out.push({ text: `  * ${item.label}: ${item.value}` }));
        break;

      case 'ls':
        out.push(
          { text: 'README.txt        Projects.exe      3D_Studio.exe', tone: 'accent' },
          { text: 'Gallery.exe       PixelPaint.exe    WinSynth.exe', tone: 'accent' },
          { text: 'Terminal.exe      guestbook.log     secret_shader.glsl', tone: 'dim' },
        );
        break;

      case 'cat':
        if (argStr.toLowerCase().includes('readme')) {
          PROFILE.bio.forEach((p) => out.push({ text: p }));
        } else if (argStr.toLowerCase().includes('secret')) {
          out.push(
            { text: '// secret_shader.glsl', tone: 'dim' },
            { text: 'vec3 y2kGlow(vec2 uv, float t) {', tone: 'accent' },
            { text: '  return 0.5 + 0.5 * cos(t + uv.xyx + vec3(0.0, 2.0, 4.0));' },
            { text: '}' },
          );
        } else {
          out.push({ text: `cat: ${argStr || '(missing file)'}: try "cat README.txt" or "cat secret_shader.glsl"`, tone: 'warn' });
        }
        break;

      case 'projects':
        out.push({ text: `Found ${PROJECTS.length} projects in C:\\Niko\\Projects:`, tone: 'warn' });
        PROJECTS.forEach((p, idx) => {
          out.push({ text: `  [${idx + 1}] ${p.title} (${p.category}, ${p.year}) — ${p.tagline}` });
        });
        out.push({ text: 'Run "open projects" to explore visually, or "open 3d" for interactive models.', tone: 'dim' });
        break;

      case 'skills':
        Object.entries(PROFILE.skills).forEach(([group, list]) => {
          out.push({ text: `[${group}]`, tone: 'warn' });
          out.push({ text: `  ${list.join('  •  ')}` });
        });
        break;

      case 'certs':
      case 'certifications':
        out.push({ text: 'Certifications:', tone: 'warn' });
        PROFILE.certifications.forEach((c) => {
          out.push({ text: `  * ${c.issuer.padEnd(10)} ${c.title}` });
        });
        break;

      case 'open': {
        const target = (args[0] || '').toLowerCase();
        const aliasMap = {
          readme: 'about',
          about: 'about',
          '3d': 'studio3d',
          studio: 'studio3d',
          studio3d: 'studio3d',
          projects: 'projects',
          explorer: 'projects',
          gallery: 'gallery',
          art: 'gallery',
          paint: 'paint',
          pixelpaint: 'paint',
          synth: 'synth',
          music: 'synth',
          winsynth: 'synth',
          display: 'display',
          settings: 'display',
          properties: 'display',
        };
        const appId = aliasMap[target];
        if (appId) {
          onOpenApp(appId);
          out.push({ text: `Launching ${target} window... OK`, tone: 'accent' });
        } else {
          playError();
          out.push({
            text: `Unknown app "${target}". Try: open readme | 3d | projects | gallery | paint | synth | display`,
            tone: 'err',
          });
        }
        break;
      }

      case 'scheme': {
        const s = (args[0] || '').toLowerCase();
        const schemeMap = {
          classic: 'classic98',
          classic98: 'classic98',
          lilac: 'y2kLilac',
          y2klilac: 'y2kLilac',
          cyber: 'cyberDark',
          cyberdark: 'cyberDark',
          dark: 'cyberDark',
          peach: 'cozyPeach',
          cozypeach: 'cozyPeach',
        };
        const nextScheme = schemeMap[s];
        if (nextScheme) {
          onChangeColorScheme(nextScheme);
          const meta = COLOR_SCHEMES.find((c) => c.id === nextScheme);
          out.push({ text: `OS Color Scheme switched to "${meta?.name || nextScheme}".`, tone: 'accent' });
        } else {
          out.push({ text: 'Available color schemes: classic | lilac | cyber | peach', tone: 'warn' });
        }
        break;
      }

      case 'screensaver':
      case 'ss':
        onLaunchScreensaver();
        out.push({ text: 'Starting screensaver module...', tone: 'accent' });
        break;

      case 'theme':
      case 'wallpaper': {
        const t = (args[0] || '').toLowerCase();
        const themeMap = {
          xp: 'blissXp',
          blissxp: 'blissXp',
          bliss: 'blissXp',
          win95: 'win95Logo',
          win95logo: 'win95Logo',
          '95': 'win95Logo',
          meadow: 'blissMeadow',
          blissmeadow: 'blissMeadow',
          hills: 'blissMeadow',
          clouds: 'clouds95',
          clouds95: 'clouds95',
          wave: 'y2kWave',
          y2kwave: 'y2kWave',
          y2k: 'y2kWave',
          aero: 'y2kWave',
          space: 'space98',
          space98: 'space98',
          cosmos: 'space98',
          teal: 'teal98',
          teal98: 'teal98',
          tiles: 'win98Tiles',
          win98tiles: 'win98Tiles',
        };
        const nextTheme = themeMap[t];
        if (nextTheme) {
          onChangeWallpaper(nextTheme);
          const meta = WALLPAPERS.find((w) => w.id === nextTheme);
          out.push({ text: `Desktop wallpaper switched to "${meta?.name || nextTheme}".`, tone: 'accent' });
        } else {
          out.push({ text: 'Wallpapers: xp | win95 | meadow | clouds | wave | space | teal | tiles', tone: 'warn' });
        }
        break;
      }

      case 'crt':
        onToggleCrt();
        out.push({ text: `CRT scanlines ${crtEnabled ? 'DISABLED' : 'ENABLED'}.`, tone: 'accent' });
        break;

      case 'contact':
        out.push(
          { text: `Email:   ${PROFILE.email}`, tone: 'accent' },
          ...PROFILE.socials.map((s) => ({ text: `${s.label.padEnd(10)} ${s.handle} (${s.url})` })),
        );
        if (args[0] === 'copy' && navigator.clipboard) {
          navigator.clipboard.writeText(PROFILE.email).catch(() => {});
          out.push({ text: 'Copied email address to clipboard!', tone: 'warn' });
        }
        break;

      case 'whoami':
        out.push({ text: `visitor (exploring ${PROFILE.name}'s personal home on the web)` });
        break;

      case 'date':
        out.push({ text: new Date().toString() });
        break;

      case 'cowsay': {
        const msg = argStr || 'Welcome to my retro web home!';
        const border = '-'.repeat(Math.min(msg.length + 2, 46));
        out.push(
          { text: ` ${border}` },
          { text: `< ${msg.slice(0, 44)} >`, tone: 'warn' },
          { text: ` ${border}` },
          { text: '        \\   ^__^' },
          { text: '         \\  (oo)\\_______' },
          { text: '            (__)\\       )\\/\\' },
          { text: '                ||----w |' },
          { text: '                ||     ||' },
        );
        break;
      }

      case 'matrix':
        setPhosphor('green');
        out.push(
          { text: '01001110 01001001 01001011 01001111 // LINK ESTABLISHED', tone: 'accent' },
          { text: 'ｱｲｳｴｵｶｷｸｹｺ 0x9F4A ｻｼｽｾｿﾀﾁﾂﾃﾄ // ARCH + HYPRLAND + 3D SYNCED', tone: 'dim' },
          { text: 'DAR ES SALAAM NODE ONLINE — BUILD FROM THE GROUND UP.', tone: 'warn' },
        );
        break;

      default:
        playError();
        out.push({ text: `Command not found: "${cmd}". Type "help" for available commands.`, tone: 'err' });
    }

    playClick();
    appendLines(out);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const lower = input.trim().toLowerCase();
      if (!lower) return;
      const match = COMMAND_LIST.find((c) => c.startsWith(lower));
      if (match) setInput(match + (match === 'open' || match === 'theme' || match === 'scheme' || match === 'cowsay' ? ' ' : ''));
    }
  };

  return (
    <>
      <div className="terminal-toolbar">
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700 }}>CRT:</span>
          {['green', 'amber', 'cyan'].map((mode) => (
            <button
              key={mode}
              type="button"
              className={`win-btn ${phosphor === mode ? 'is-active' : ''}`}
              style={{ minHeight: '20px', padding: '1px 7px', fontSize: '11px' }}
              onClick={() => {
                playClick();
                setPhosphor(mode);
              }}
            >
              {mode}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            type="button"
            className="win-btn"
            style={{ minHeight: '20px', padding: '1px 7px', fontSize: '11px' }}
            onClick={() => runCommand('neofetch')}
          >
            neofetch
          </button>
          <button
            type="button"
            className="win-btn"
            style={{ minHeight: '20px', padding: '1px 7px', fontSize: '11px' }}
            onClick={() => runCommand('help')}
          >
            help
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className={`terminal-wrap bevel-in ${phosphor}`}
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line, idx) => (
          <div key={idx} className={`terminal-line ${line.tone || ''}`}>
            {line.text || '\u00A0'}
          </div>
        ))}
        <div className="terminal-input-row">
          <span className="terminal-prompt">visitor@{PROFILE.handle}-os:~$</span>
          <input
            ref={inputRef}
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck={false}
            aria-label="Terminal command input"
          />
        </div>
      </div>
    </>
  );
}
