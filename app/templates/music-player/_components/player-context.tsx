"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import { TRACKS, type Track } from "../_data";

interface PlayerContextValue {
  currentTrack: Track;
  currentIndex: number;
  isPlaying: boolean;
  progress: number;
  isLiked: (id: number) => boolean;
  playTrack: (id: number) => void;
  togglePlay: () => void;
  skip: (direction: 1 | -1) => void;
  toggleLike: (id: number) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [likedIds, setLikedIds] = useState<number[]>(
    () => TRACKS.filter((track) => track.liked).map((track) => track.id)
  );

  const value = useMemo<PlayerContextValue>(() => {
    const currentTrack = TRACKS[currentIndex];

    return {
      currentTrack,
      currentIndex,
      isPlaying,
      progress,
      isLiked: (id) => likedIds.includes(id),
      playTrack: (id) => {
        const index = TRACKS.findIndex((track) => track.id === id);
        if (index < 0) return;
        if (index === currentIndex) {
          setIsPlaying((playing) => !playing);
          return;
        }
        setCurrentIndex(index);
        setIsPlaying(true);
        setProgress(0);
      },
      togglePlay: () => setIsPlaying((playing) => !playing),
      skip: (direction) => {
        setCurrentIndex((prev) => (prev + direction + TRACKS.length) % TRACKS.length);
        setProgress(0);
      },
      toggleLike: (id) =>
        setLikedIds((prev) => (prev.includes(id) ? prev.filter((valueId) => valueId !== id) : [...prev, id])),
    };
  }, [currentIndex, isPlaying, progress, likedIds]);

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const value = useContext(PlayerContext);
  if (!value) throw new Error("usePlayer must be used inside PlayerProvider");
  return value;
}
