import React, { useState, useEffect, useRef } from 'react';
import { useTerminal } from '../hooks/useTerminal';
import { config } from '../config';
import { parseCommand } from '../utils/commandParser';
import './Terminal.css';

const Terminal: React.FC = () => {
  const { history, addHistory, clearHistory, commandHistory, historyIndex, setHistoryIndex } = useTerminal();
  const [input, setInput] = useState('');
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Initial welcome message
    if (history.length === 0) {
      addHistory('', (
        <div>
          <p>Welcome to {config.name}'s Portfolio Terminal.</p>
          <p>Type 'help' to see available commands.</p>
        </div>
      ));
    }
  }, []);

  useEffect(() => {
    // Scroll to bottom on history change
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const command = input.trim();
      
      if (command.toLowerCase() === 'clear') {
        clearHistory();
      } else {
        const output = parseCommand(command);
        addHistory(input, output);
      }
      
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInput(commandHistory[nextIndex]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const commands = ['help', 'about', 'projects', 'skills', 'socials', 'clear', 'whoami', 'neofetch', 'sudo', 'matrix'];
      const matches = commands.filter(c => c.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        setInput(matches[0]);
      }
    }
  };

  return (
    <div 
      className="terminal-container" 
      ref={terminalRef}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="terminal-history">
        {history.map((item, index) => (
          <div key={index} className="history-item">
            {item.command && (
              <div className="history-command">
                <span className="prompt">{config.username}@portfolio:~$</span>
                <span>{item.command}</span>
              </div>
            )}
            <div className="history-output">{item.output}</div>
          </div>
        ))}
      </div>
      
      <div className="input-area">
        <span className="prompt">{config.username}@portfolio:~$</span>
        <input
          ref={inputRef}
          type="text"
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
