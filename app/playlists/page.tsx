import { AppShell } from '@/components/layout/AppShell';
import { PlaylistCard } from '@/components/ui/PlaylistCard';
import { playlists } from '@/lib/data';

export default function PlaylistsPage() {
  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 font-[family-name:var(--font-display)]">
            Playlists
          </h1>
          <p className="text-gray-400">
            Curated collections of sessions for every mood
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
