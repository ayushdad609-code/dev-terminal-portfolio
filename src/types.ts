import type { JSX } from 'react';

export interface HistoryItem {
  command: string;
  output: string | JSX.Element;
  timestamp: Date;
}

export interface Project {
  name: string;
  description: string;
  url: string;
}

export interface Config {
  name: string;
  username: string;
  bio: string;
  socials: Record<string, string>;
  projects: Project[];
  skills: string[];
  theme: {
    background: string;
    foreground: string;
    prompt: string;
    error: string;
  };
}
