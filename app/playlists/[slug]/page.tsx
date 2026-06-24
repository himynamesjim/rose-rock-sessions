import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Play } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { playlists, sessions, artists } from '@/lib/data';

interface PlaylistPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PlaylistPage({ params }: PlaylistPageProps) {
  const { slug } = await params;
  const playlist = playlists.find((p) => p.slug === slug);

  if (!playlist) {
    notFound();
  }

  const playlistSessions = sessions.filter((s) =>
    playlist.sessionIds.includes(s.id)
  );

  return (
    <AppShell>
      <div className="p-8">
        {/* Playlist Header */}
        <div className="flex gap-8 mb-12">
          <div className="relative w-64 h-64 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={playlist.coverUrl}
              alt={playlist.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-end pb-4">
            <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">
              Playlist
            </p>
            <h1 className="text-5xl font-bold text-white mb-4 font-[family-name:var(--font-display)]">
              {playlist.name}
            </h1>
            <p className="text-gray-300 text-lg mb-6 max-w-2xl">
              {playlist.description}
            </p>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium rounded-lg transition-colors">
                <Play className="w-5 h-5" />
                <span>Play All</span>
              </button>
              <p className="text-sm text-gray-400">
                {playlist.sessionIds.length} sessions
              </p>
            </div>
          </div>
        </div>

        {/* Track List */}
        <div className="space-y-2">
          {playlistSessions.map((session, index) => {
            const artist = artists.find((a) => a.id === session.artistId);
            return (
              <div
                key={session.id}
                className="group flex items-center gap-4 p-4 rounded-lg hover:bg-[var(--card)] transition-colors cursor-pointer"
              >
                <div className="w-10 text-center">
                  <span className="text-gray-400 group-hover:hidden">
                    {index + 1}
                  </span>
                  <Play className="w-5 h-5 text-[var(--accent)] hidden group-hover:inline-block mx-auto" />
                </div>
                <div className="relative w-14 h-14 rounded overflow-hidden flex-shrink-0">
                  <Image
                    src={session.coverUrl}
                    alt={session.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium truncate">
                    {session.title}
                  </h3>
                  <p className="text-sm text-gray-400 truncate">
                    {artist?.name}
                  </p>
                </div>
                <div className="text-sm text-gray-400">
                  Session #{session.sessionNumber}
                </div>
                <div className="text-sm text-gray-400 w-16 text-right">
                  {session.duration}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
