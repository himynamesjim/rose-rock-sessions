import { Playlist } from './types';

export const playlists: Playlist[] = [
  {
    id: '1',
    name: 'Late Night Sessions',
    slug: 'late-night-sessions',
    description: 'Intimate, after-hours performances perfect for winding down. Candlelit room, hushed vocals, and soul-stirring melodies.',
    coverUrl: 'https://picsum.photos/seed/playlist1/600/600',
    sessionIds: ['2', '6', '7', '16'],
  },
  {
    id: '2',
    name: 'Songwriters Circle',
    slug: 'songwriters-circle',
    description: 'In-the-round sessions featuring Oklahoma\'s finest storytellers sharing songs and stories.',
    coverUrl: 'https://picsum.photos/seed/playlist2/600/600',
    sessionIds: ['10', '17', '4', '2'],
  },
  {
    id: '3',
    name: 'Field Recordings',
    slug: 'field-recordings',
    description: 'Raw, unpolished, and authentic. Captured in barns, backyards, and open fields under the Oklahoma sky.',
    coverUrl: 'https://picsum.photos/seed/playlist3/600/600',
    sessionIds: ['8', '14', '15', '18'],
  },
  {
    id: '4',
    name: 'Full Band Sessions',
    slug: 'full-band-sessions',
    description: 'The full ensemble experience. Drums, bass, guitars, and harmonies filling the listening room.',
    coverUrl: 'https://picsum.photos/seed/playlist4/600/600',
    sessionIds: ['1', '3', '5', '8', '11'],
  },
  {
    id: '5',
    name: 'Red Dirt Roots',
    slug: 'red-dirt-roots',
    description: 'The sound of Oklahoma. Honky-tonk, country, and Americana straight from the heartland.',
    coverUrl: 'https://picsum.photos/seed/playlist5/600/600',
    sessionIds: ['3', '9', '15', '18', '7'],
  },
  {
    id: '6',
    name: 'Acoustic & Unplugged',
    slug: 'acoustic-unplugged',
    description: 'Stripped down to the essentials. Just voice, guitar, and honest emotion.',
    coverUrl: 'https://picsum.photos/seed/playlist6/600/600',
    sessionIds: ['2', '6', '14', '16'],
  },
];
