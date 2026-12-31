import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

const MAX_HISTORY = 8;

export function useSearchHistory() {
  const [history, setHistory] = useLocalStorage<string[]>('search-history', []);

  const addKeyword = useCallback(
    (keyword: string) => {
      setHistory((prev) => [keyword, ...prev.filter((k) => k !== keyword)].slice(0, MAX_HISTORY));
    },
    [setHistory],
  );

  const removeKeyword = useCallback(
    (keyword: string) => setHistory((prev) => prev.filter((k) => k !== keyword)),
    [setHistory],
  );

  return { history, addKeyword, removeKeyword };
}
