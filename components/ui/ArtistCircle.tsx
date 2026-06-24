import Link from 'next/link';
import Image from 'next/image';
import { Artist } from '@/lib/data/types';

interface ArtistCircleProps {
  artist: Artist;
}

export function ArtistCircle({ artist }: ArtistCircleProps) {
  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="group block text-center shrink-0 w-36"
    >
      <div className="relative w-32 h-32 mx-auto mb-3 rounded-full overflow-hidden border-2 border-[var(--border)] group-hover:border-[var(--accent)] transition-all shadow-lg">
        <Image
          src={artist.imageUrl}
          alt={artist.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <h3 className="text-sm font-semibold text-white group-hover:text-[var(--accent)] transition-colors line-clamp-1 px-1">
        {artist.name}
      </h3>
      <p className="text-xs text-gray-400 mt-1 line-clamp-1 px-1">{artist.genre.split('/')[0].trim()}</p>
    </Link>
  );
}
