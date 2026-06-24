'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SessionCard } from '@/components/ui/SessionCard';
import { sessions, artists } from '@/lib/data';
import { Filter } from 'lucide-react';

export default function ArchivePage() {
  const [selectedArtist, setSelectedArtist] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const years = Array.from(
    new Set(sessions.map((s) => new Date(s.date).getFullYear()))
  ).sort((a, b) => b - a);

  const filteredSessions = sessions.filter((session) => {
    if (selectedArtist !== 'all' && session.artistId !== selectedArtist) {
      return false;
    }
    if (selectedYear !== 'all' && new Date(session.date).getFullYear().toString() !== selectedYear) {
      return false;
    }
    return true;
  });

  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 font-[family-name:var(--font-display)]">
            Archive
          </h1>
          <p className="text-gray-400">
            Browse all {sessions.length} sessions from the Rose Rock Sessions archive
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex items-center gap-4 p-4 bg-[var(--card)] rounded-xl border border-[var(--border)]">
          <Filter className="w-5 h-5 text-gray-400" />
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-400">Artist:</label>
            <select
              value={selectedArtist}
              onChange={(e) => setSelectedArtist(e.target.value)}
              className="px-3 py-1.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm text-white focus:outline-none focus:border-[var(--accent)]"
            >
              <option value="all">All Artists</option>
              {artists.map((artist) => (
                <option key={artist.id} value={artist.id}>
                  {artist.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-400">Year:</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-3 py-1.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm text-white focus:outline-none focus:border-[var(--accent)]"
            >
              <option value="all">All Years</option>
              {years.map((year) => (
                <option key={year} value={year.toString()}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="ml-auto text-sm text-gray-400">
            {filteredSessions.length} session{filteredSessions.length !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredSessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
