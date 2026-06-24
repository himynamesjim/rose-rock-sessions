import Image from 'next/image';
import { notFound } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { SessionCard } from '@/components/ui/SessionCard';
import { artists, sessions } from '@/lib/data';

interface ArtistPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ArtistPage({ params }: ArtistPageProps) {
  const { slug } = await params;
  const artist = artists.find((a) => a.slug === slug);

  if (!artist) {
    notFound();
  }

  const artistSessions = sessions.filter((s) => s.artistId === artist.id);

  return (
    <AppShell>
      <div className="p-8">
        {/* Artist Header */}
        <div className="relative h-80 rounded-2xl overflow-hidden mb-8">
          <Image
            src={artist.imageUrl}
            alt={artist.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <p className="text-[var(--accent)] text-sm font-medium mb-2 uppercase tracking-wider">
              {artist.genre}
            </p>
            <h1 className="text-5xl font-bold text-white mb-4 font-[family-name:var(--font-display)]">
              {artist.name}
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl">{artist.bio}</p>
          </div>
        </div>

        {/* Sessions */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 font-[family-name:var(--font-display)]">
            Sessions ({artistSessions.length})
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {artistSessions.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
