"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { MediaList } from "@/components/media/media-list";
import { MediaListSkeleton } from "@/components/media/media-list-skeleton";
import { ALL_SERIES } from "@/config/constants";
import { useSeriesStore } from "@/store/series-store";

const ITEMS_PER_PAGE = 28;
const LOAD_DELAY = 300;
const PRELOAD_MARGIN = 300;

function LoadSeries() {
  const series = useSeriesStore((state) => state.series);
  const appendSeries = useSeriesStore((state) => state.appendSeries);
  const resetSeries = useSeriesStore((state) => state.resetSeries);

  const [isLoading, setIsLoading] = useState(false);
  const isLoadingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const hasMoreSeries = series.length < ALL_SERIES.length;

  const isSentinelNearViewport = useCallback(() => {
    const element = sentinelRef.current;
    if (!element) return false;
    return element.getBoundingClientRect().top <= window.innerHeight + PRELOAD_MARGIN;
  }, []);

  const loadMoreSeries = useCallback(() => {
    const currentSeries = useSeriesStore.getState().series;
    if (isLoadingRef.current || currentSeries.length >= ALL_SERIES.length) return;

    isLoadingRef.current = true;
    setIsLoading(true);

    timerRef.current = setTimeout(() => {
      const latestSeries = useSeriesStore.getState().series;
      const nextSeries = ALL_SERIES.slice(
        latestSeries.length,
        latestSeries.length + ITEMS_PER_PAGE
      );

      if (nextSeries.length > 0) {
        appendSeries(nextSeries);
      }

      isLoadingRef.current = false;
      setIsLoading(false);
      timerRef.current = null;
    }, LOAD_DELAY);
  }, [appendSeries]);

  useEffect(() => {
    resetSeries();
    isLoadingRef.current = false;
    setIsLoading(false);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [resetSeries]);

  useEffect(() => {
    const element = sentinelRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMoreSeries();
      },
      { rootMargin: `${PRELOAD_MARGIN}px` }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [loadMoreSeries]);

  useEffect(() => {
    if (series.length === 0) return;
    if (isSentinelNearViewport()) loadMoreSeries();
  }, [series.length, loadMoreSeries, isSentinelNearViewport]);

  return (
    <>
      <MediaList results={series} />
      {isLoading && hasMoreSeries && <MediaListSkeleton type="Series" />}
      <div ref={sentinelRef} className="h-1" />
    </>
  );
}

export { LoadSeries };
