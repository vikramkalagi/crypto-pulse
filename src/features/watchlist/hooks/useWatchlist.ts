import { useEffect, useState } from "react";

const STORAGE_KEY = "cryptopulse-watchlist";

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(watchlist),
    );
  }, [watchlist]);

  const isWatched = (coinId: string) =>
    watchlist.includes(coinId);

  const toggleWatchlist = (coinId: string) => {
    setWatchlist((current) =>
      current.includes(coinId)
        ? current.filter((id) => id !== coinId)
        : [...current, coinId],
    );
  };

  return {
    watchlist,
    isWatched,
    toggleWatchlist,
  };
}