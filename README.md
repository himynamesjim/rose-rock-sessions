# Rose Rock Sessions

A concept web app showcasing an intimate, membership-driven music streaming platform for Oklahoma's finest songwriters and artists. Think a boutique, Americana/red-dirt "listening room" version of Spotify.

## Project Overview

This is a **fully-styled, non-functional prototype** built to demonstrate the user experience and visual design. All data is seeded from mock files, and features like authentication, payments, file uploads, and audio streaming are not wired to real backends.

### Key Features

- Premium, editorial design with warm espresso tones and rust/terracotta accents
- Persistent app shell with sidebar navigation, top bar, and bottom audio player
- Full browsing experience: Home, Archive, Artists, Playlists, Sessions
- Membership tiers (Listener / Founding Listener)
- Library management: Favorites, Downloads, History
- Styled auth pages (Login/Signup)
- All routes are navigable with realistic mock data

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **lucide-react** for icons
- **Google Fonts** (Playfair Display + Inter)
- Mock data in `/lib/data`
- Picsum placeholder images

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm

### Installation

```bash
# Install dependencies
npm install
# or
pnpm install

# Run the development server
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
Rose Rock Sessions/
├── app/                      # Next.js app routes
│   ├── page.tsx             # Home page
│   ├── archive/             # Full session archive
│   ├── artists/             # Artist listing and detail
│   ├── playlists/           # Playlist listing and detail
│   ├── sessions/[id]/       # Session detail
│   ├── favorites/           # User favorites
│   ├── downloads/           # Downloaded sessions
│   ├── library/             # User library pages
│   ├── login/               # Login page (non-functional)
│   ├── signup/              # Signup page (non-functional)
│   ├── membership/          # Membership tiers
│   └── settings/            # User settings
├── components/
│   ├── layout/              # AppShell, Sidebar, TopBar, AudioPlayer
│   └── ui/                  # Reusable UI components
├── lib/
│   └── data/                # Mock data (artists, sessions, playlists, user)
└── public/                  # Static assets
```

## Design Direction

- **Background:** Deep warm charcoal/espresso (#1a1512)
- **Accent:** Rust/terracotta (#b5562f)
- **Typography:**
  - Display: Playfair Display (serif)
  - UI/Body: Inter (sans-serif)
- **Mood:** Warm, dim, vintage listening room aesthetic
- **Imagery:** Photo-forward cards with dark gradient overlays

## Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with hero banner and content rows |
| `/recently-added` | Recently added sessions grid |
| `/archive` | Full session archive with filters |
| `/artists` | Artist grid |
| `/artists/[slug]` | Artist detail page |
| `/playlists` | Playlist grid |
| `/playlists/[slug]` | Playlist detail page |
| `/sessions/[id]` | Session detail with tracklist |
| `/favorites` | Favorited sessions |
| `/downloads` | Downloaded sessions |
| `/library/*` | Library sections (playlists, saved, later, history) |
| `/login` | Login form (non-functional) |
| `/signup` | Signup form (non-functional) |
| `/membership` | Membership tiers |
| `/settings` | User settings |

## Future Implementation (Not Included)

This prototype is designed to accept real backends later:

- **CMS:** Payload CMS for content management
- **Database:** Neon Postgres for user data, sessions, artists
- **Auth:** NextAuth.js or Clerk
- **Storage:** AWS S3 or similar for audio files
- **Streaming:** Audio.js or Howler.js for playback
- **Payments:** Stripe for subscriptions

Look for `TODO` comments in the code indicating where real data fetching would be integrated.

## Deploy to Vercel

```bash
vercel deploy
```

Or push to a GitHub repo and connect to Vercel for automatic deployments.

## License

This is a concept project. Not for production use without implementing real backend services.

---

Built with care for music lovers and Oklahoma songwriters.
