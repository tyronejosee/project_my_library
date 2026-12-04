"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { MediaList } from "@/components/media/media-list";
import { MediaListSkeleton } from "@/components/media/media-list-skeleton";
import { useMoviesStore } from "@/store/movies-store";
import type { Media } from "@/types";

const ITEMS_PER_PAGE = 28;
const LOAD_DELAY = 300;
const PRELOAD_MARGIN = 300;

type LoadMoviesProps = {
  data: Media[];
};

function LoadMovies({ data }: LoadMoviesProps) {
  const movies = useMoviesStore((state) => state.movies);
  const appendMovies = useMoviesStore((state) => state.appendMovies);
  const resetMovies = useMoviesStore((state) => state.resetMovies);

  const [isLoading, setIsLoading] = useState(false);
  const isLoadingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const hasMoreMovies = movies.length < data.length;

  const isSentinelNearViewport = useCallback(() => {
    const element = sentinelRef.current;
    if (!element) return false;
    return element.getBoundingClientRect().top <= window.innerHeight + PRELOAD_MARGIN;
  }, []);

  const loadMoreMovies = useCallback(() => {
    const currentMovies = useMoviesStore.getState().movies;
    if (isLoadingRef.current || currentMovies.length >= data.length) return;

    isLoadingRef.current = true;
    setIsLoading(true);

    timerRef.current = setTimeout(() => {
      const latestMovies = useMoviesStore.getState().movies;
      const nextMovies = data.slice(
        latestMovies.length,
        latestMovies.length + ITEMS_PER_PAGE
      );

      if (nextMovies.length > 0) {
        appendMovies(nextMovies);
      }

      isLoadingRef.current = false;
      setIsLoading(false);
      timerRef.current = null;
    }, LOAD_DELAY);
  }, [data, appendMovies]);

  // Reset the store when the dataset changes (genre -> movies, genre A -> genre B).
  useEffect(() => {
    resetMovies();
    isLoadingRef.current = false;
    setIsLoading(false);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [data, resetMovies]);

  useEffect(() => {
    const element = sentinelRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMoreMovies();
      },
      { rootMargin: `${PRELOAD_MARGIN}px` }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [loadMoreMovies]);

  // Keep loading while the sentinel stays near the viewport (short lists).
  useEffect(() => {
    if (movies.length === 0) return;
    if (isSentinelNearViewport()) loadMoreMovies();
  }, [movies.length, loadMoreMovies, isSentinelNearViewport]);

  return (
    <>
      <MediaList results={movies} />
      {isLoading && hasMoreMovies && <MediaListSkeleton type="Movies" />}
      <div ref={sentinelRef} className="h-1" />
    </>
  );
}

export { LoadMovies };
