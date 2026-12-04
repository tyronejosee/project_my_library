import { Media } from "@/types";
import { create } from "zustand";

interface SeriesState {
  series: Media[];
  appendSeries: (series: Media[]) => void;
  resetSeries: () => void;
}

export const useSeriesStore = create<SeriesState>((set) => ({
  series: [],
  appendSeries: (series) => set((state) => ({ series: [...state.series, ...series] })),
  resetSeries: () => set({ series: [] }),
}));
