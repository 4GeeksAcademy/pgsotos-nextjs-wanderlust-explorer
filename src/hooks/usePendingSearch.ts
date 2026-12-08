"use client";

import { useCallback, useEffect, useRef } from "react";

export type PendingSearch = {
  /** Remember a search value this hook's owner wrote to the URL and not yet confirmed. */
  markWritten: (search: string) => void;
};

/**
 * Tracks search values written to the URL that have not landed yet, so a late
 * navigation for an older value is not mistaken for an external change.
 * `onExternalChange` runs only for URL values we did not write (Back/Forward,
 * links, Clear); it receives the raw URL value.
 */
export const usePendingSearch = (
  urlSearch: string,
  onExternalChange: (search: string) => void,
): PendingSearch => {
  const pending = useRef<string[]>([]);

  const markWritten = useCallback((search: string) => {
    if (pending.current[pending.current.length - 1] !== search) {
      pending.current.push(search);
    }
  }, []);

  useEffect(() => {
    const index = pending.current.indexOf(urlSearch.trim());
    if (index === -1) {
      pending.current = [];
      onExternalChange(urlSearch);
    } else {
      // Confirmed: drop this value and any older ones.
      pending.current = pending.current.slice(index + 1);
    }
  }, [urlSearch, onExternalChange]);

  return { markWritten };
};
