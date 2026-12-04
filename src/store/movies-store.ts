import { Media } from "@/types";
import { create } from "zustand";

interface MoviesState {
  movies: Media[];
  appendMovies: (movies: Media[]) => void;
  resetMovies: () => void;
}

export const useMoviesStore = create<MoviesState>((set) => ({
  movies: [],
  appendMovies: (movies) => set((state) => ({ movies: [...state.movies, ...movies] })),
  resetMovies: () => set({ movies: [] }),
}));
