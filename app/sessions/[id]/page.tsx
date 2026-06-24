'use client';

import { use, useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Play, Heart, Download, Share2 } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { sessions, artists } from '@/lib/data';

interface SessionPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function SessionPage({ params }: SessionPageProps) {
  const { id } = use(params);
  const session = sessions.find((s) => s.id === id);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showDownloadToast, setShowDownloadToast] = useState(false);

  if (!session) {
    notFound();
  }

  const artist = artists.find((a) => a.id === session.artistId);

  const handleDownload = () => {
    // TODO: Implement real download functionality
    setShowDownloadToast(true);
    setTimeout(() => setShowDownloadToast(false), 3000);
  };

  return (
    <AppShell>
      <div className="p-8">
        {/* Session Header */}
        <div className="flex gap-8 mb-12">
          <div className="relative w-80 h-80 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={session.coverUrl}
              alt={session.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-end pb-4">
            <p className="text-sm text-[var(--accent)] mb-2 uppercase tracking-wider font-medium">
              Session #{session.sessionNumber}
            </p>
            <h1 className="text-5xl font-bold text-white mb-2 font-[family-name:var(--font-display)]">
              {session.title}
            </h1>
            <p className="text-2xl text-gray-300 mb-4">{artist?.name}</p>
            <p className="text-gray-400 mb-6">
              {new Date(session.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}{' '}
              · {session.duration} · {session.tracks.length} tracks
            </p>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium rounded-lg transition-colors">
                <Play className="w-5 h-5" />
                <span>Play</span>
              </button>
              <button
                onClick={() => setIsFavorited(!isFavorited)}
                className={`p-3 rounded-lg border transition-colors ${
                  isFavorited
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                    : 'border-[var(--border)] text-gray-400 hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleDownload}
                className="p-3 rounded-lg border border-[var(--border)] text-gray-400 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Download className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-lg border border-[var(--border)] text-gray-400 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tracklist */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 font-[family-name:var(--font-display)]">
            Tracklist
          </h2>
          <div className="space-y-2">
            {session.tracks.map((track, index) => (
              <div
                key={track.id}
                className="group flex items-center gap-4 p-4 rounded-lg hover:bg-[var(--card)] transition-colors cursor-pointer"
              >
                <div className="w-10 text-center">
                  <span className="text-gray-400 group-hover:hidden">
                    {index + 1}
                  </span>
                  <Play className="w-5 h-5 text-[var(--accent)] hidden group-hover:inline-block mx-auto" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-medium">{track.title}</h3>
                  <p className="text-sm text-gray-400">{artist?.name}</p>
                </div>
                <div className="text-sm text-gray-400">{track.duration}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Download Toast */}
        {showDownloadToast && (
          <div className="fixed bottom-32 right-8 p-4 bg-[var(--card)] border border-[var(--accent)] rounded-lg shadow-lg">
            <p className="text-white font-medium mb-1">Download Feature</p>
            <p className="text-sm text-gray-400">
              This is a non-functional prototype. Download would be implemented
              in production.
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
