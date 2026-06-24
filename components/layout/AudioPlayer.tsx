'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  ListMusic
} from 'lucide-react';

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  // Mock now playing data
  const nowPlaying = {
    thumbnail: 'https://picsum.photos/seed/session6/80/80',
    title: 'Oklahoma Sky (Live)',
    artist: 'Oklahoma Sky',
    session: 'Session #18',
    date: 'May 12, 2024',
    currentTime: '1:24',
    duration: '4:11',
    progress: 33, // percentage
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-[#0f0d0b] border-t border-[var(--border)] z-50">
      <div className="h-full px-6 flex items-center justify-between gap-6">
        {/* Now Playing Info */}
        <div className="flex items-center gap-4 w-80">
          <div className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-[var(--card)]">
            <Image
              src={nowPlaying.thumbnail}
              alt={nowPlaying.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-white truncate">
              {nowPlaying.title}
            </h4>
            <p className="text-xs text-gray-400 truncate">
              {nowPlaying.artist}
            </p>
            <p className="text-xs text-gray-500">
              {nowPlaying.session} · {nowPlaying.date}
            </p>
          </div>
        </div>

        {/* Center Controls */}
        <div className="flex-1 max-w-2xl flex flex-col justify-center gap-2">
          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
              <Shuffle className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-9 h-9 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] flex items-center justify-center text-white transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>
            <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>
            <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          {/* Waveform progress with timestamps */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 w-9 text-right tabular-nums">
              {nowPlaying.currentTime}
            </span>
            <div className="flex-1 h-7 flex items-center gap-0.5 overflow-hidden">
              {Array.from({ length: 60 }).map((_, i) => {
                // Deterministic pattern so server and client render identically
                const heightPercent = 20 + (Math.sin(i * 0.3) + 1) * 40;
                const played = i < (nowPlaying.progress / 100) * 60;
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-full transition-all"
                    style={{
                      height: `${heightPercent}%`,
                      backgroundColor: played ? 'var(--accent)' : '#4a4a4a',
                      opacity: played ? 1 : 0.4,
                    }}
                  />
                );
              })}
            </div>
            <span className="text-xs text-gray-400 w-9 tabular-nums">
              {nowPlaying.duration}
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-4 w-80 justify-end">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-gray-400" />
            <div className="w-24 h-1 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-[var(--accent)]" />
            </div>
          </div>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <ListMusic className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
