import { AppShell } from '@/components/layout/AppShell';
import { ArtistCircle } from '@/components/ui/ArtistCircle';
import { artists } from '@/lib/data';

export default function ArtistsPage() {
  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 font-[family-name:var(--font-display)]">
            Artists
          </h1>
          <p className="text-gray-400">
            Meet the talented musicians featured in Rose Rock Sessions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {artists.map((artist) => (
            <ArtistCircle key={artist.id} artist={artist} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
