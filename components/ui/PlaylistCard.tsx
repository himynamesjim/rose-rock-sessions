import Link from 'next/link';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { Playlist } from '@/lib/data/types';

interface PlaylistCardProps {
  playlist: Playlist;
}

export function PlaylistCard({ playlist }: PlaylistCardProps) {
  return (
    <Link
      href={`/playlists/${playlist.slug}`}
      className="group block w-full bg-[var(--card)] rounded-xl overflow-hidden border border-[var(--border)] hover:border-[var(--accent)] transition-all hover:shadow-lg hover:shadow-[var(--accent)]/10"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={playlist.coverUrl}
          alt={playlist.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-14 h-14 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] flex items-center justify-center shadow-lg transform scale-95 group-hover:scale-100 transition-transform">
            <Play className="w-6 h-6 text-white ml-0.5" />
          </button>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/95 to-transparent">
          <h3 className="text-white font-semibold text-sm mb-0.5 line-clamp-1">
            {playlist.name}
          </h3>
          <p className="text-gray-400 text-xs">
            {playlist.sessionIds.length} sessions
          </p>
        </div>
      </div>
    </Link>
  );
}
