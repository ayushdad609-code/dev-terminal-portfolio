import type { JSX } from 'react';
import { config } from '../config';

export const parseCommand = (command: string): string | JSX.Element => {
  const cmd = command.trim().toLowerCase();

  switch (cmd) {
    case 'help':
      return (
        <div>
          <p>Available commands:</p>
          <ul>
            <li><span className="prompt">about</span> - Learn more about me</li>
            <li><span className="prompt">projects</span> - View my recent work</li>
            <li><span className="prompt">skills</span> - See my technical toolkit</li>
            <li><span className="prompt">socials</span> - Get in touch</li>
            <li><span className="prompt">clear</span> - Clear the terminal</li>
            <li><span className="prompt">whoami</span> - Display current user</li>
            <li><span className="prompt">neofetch</span> - Display system information</li>
          </ul>
        </div>
      );

    case 'about':
      return config.bio;

    case 'whoami':
      return config.name;

    case 'projects':
      return (
        <div>
          {config.projects.map((p, i) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <p><strong>{p.name}</strong></p>
              <p>{p.description}</p>
              <a href={p.url} target="_blank" rel="noreferrer" style={{ color: '#00ff41' }}>
                {p.url}
              </a>
            </div>
          ))}
        </div>
      );

    case 'skills':
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {config.skills.map((s, i) => (
            <span key={i} style={{ padding: '2px 8px', border: '1px solid #333' }}>
              {s}
            </span>
          ))}
        </div>
      );

    case 'socials':
      return (
        <div>
          {Object.entries(config.socials).map(([platform, url]) => (
            <p key={platform}>
              <span style={{ textTransform: 'capitalize' }}>{platform}:</span>{' '}
              <a href={url} target="_blank" rel="noreferrer" style={{ color: '#00ff41' }}>
                {url}
              </a>
            </p>
          ))}
        </div>
      );

    case 'sudo':
      return (
        <div style={{ color: '#ff5555' }}>
          <p>Nice try! But you are already the master of this domain.</p>
          <p>Permission granted to star this repository.</p>
        </div>
      );

    case 'matrix':
      return "Wake up, Neo... The Matrix has you...";

    case 'neofetch':
      return (
        <div style={{ display: 'flex', gap: '20px' }}>
          <pre style={{ color: '#00ff41', margin: 0 }}>
{`   _______
  /  ___  \\
 /  /   \\  \\
 |  |   |  |
 \\  \\___/  /
  \\_______/`}
          </pre>
          <div>
            <p><span className="prompt">OS</span>: PortfolioOS 1.0.0</p>
            <p><span className="prompt">Kernel</span>: React v19.0.0</p>
            <p><span className="prompt">Uptime</span>: 13 mins</p>
            <p><span className="prompt">Shell</span>: CustomTerminal v1.0</p>
            <p><span className="prompt">Theme</span>: {config.theme.foreground}</p>
          </div>
        </div>
      );

    case '':
      return '';

    default:
      return (
        <span style={{ color: '#ff5555' }}>
          Command not found: {cmd}. Type 'help' for a list of available commands.
        </span>
      );
  }
};
