import { useState, useCallback } from 'react';
import type { JSX } from 'react';
import type { HistoryItem } from '../types';

export const useTerminal = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const addHistory = useCallback((command: string, output: string | JSX.Element) => {
    setHistory((prev) => [
      ...prev,
      { command, output, timestamp: new Date() },
    ]);
    if (command.trim()) {
      setCommandHistory((prev) => [command, ...prev]);
    }
    setHistoryIndex(-1);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    history,
    addHistory,
    clearHistory,
    commandHistory,
    historyIndex,
    setHistoryIndex,
  };
};
