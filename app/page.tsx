import { AppShell } from '@/components/layout/AppShell';
import { HeroBanner } from '@/components/ui/HeroBanner';
import { SectionRow } from '@/components/ui/SectionRow';
import { SessionCard } from '@/components/ui/SessionCard';
import { PlaylistCard } from '@/components/ui/PlaylistCard';
import { ArtistCircle } from '@/components/ui/ArtistCircle';
import { sessions, playlists, artists, currentUser } from '@/lib/data';

export default function HomePage() {
  // Get recently added sessions (last 6 with isNew flag)
  const recentSessions = sessions.filter((s) => s.isNew).slice(0, 6);

  // Get featured playlists (first 4)
  const featuredPlaylists = playlists.slice(0, 4);

  // Get artist spotlight (first 6)
  const spotlightArtists = artists.slice(0, 6);

  return (
    <AppShell>
      <div className="px-8 py-8 max-w-[1600px] mx-auto">
        <HeroBanner
          overline={`Welcome back, ${currentUser.name}`}
          headline="Music lives here."
          subtext="Intimate live sessions from Oklahoma's finest songwriters and artists. Recorded with care, shared with love."
          ctaText="Browse the Archive"
          ctaHref="/archive"
          backgroundImage="https://picsum.photos/seed/hero/1600/600"
        />

        <SectionRow title="Recently Added" viewAllHref="/recently-added">
          {recentSessions.map((session) => (
            <div key={session.id} className="w-64 flex-shrink-0">
              <SessionCard session={session} />
            </div>
          ))}
        </SectionRow>

        <SectionRow title="Playlists" viewAllHref="/playlists">
          {featuredPlaylists.map((playlist) => (
            <div key={playlist.id} className="w-64 flex-shrink-0">
              <PlaylistCard playlist={playlist} />
            </div>
          ))}
        </SectionRow>

        <SectionRow title="Artists Spotlight" viewAllHref="/artists">
          {spotlightArtists.map((artist) => (
            <ArtistCircle key={artist.id} artist={artist} />
          ))}
        </SectionRow>
      </div>
    </AppShell>
  );
}
