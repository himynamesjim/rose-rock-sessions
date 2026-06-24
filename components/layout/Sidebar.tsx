'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Home,
  Clock,
  Archive,
  Users,
  ListMusic,
  Heart,
  Download,
  Settings,
  LogOut
} from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Recently Added', href: '/recently-added', icon: Clock },
  { name: 'Archive', href: '/archive', icon: Archive },
  { name: 'Artists', href: '/artists', icon: Users },
  { name: 'Playlists', href: '/playlists', icon: ListMusic },
  { name: 'Favorites', href: '/favorites', icon: Heart },
  { name: 'Downloads', href: '/downloads', icon: Download },
];

const library = [
  { name: 'My Playlists', href: '/library/playlists' },
  { name: 'Saved Sessions', href: '/library/saved' },
  { name: 'Listen Later', href: '/library/later' },
  { name: 'History', href: '/library/history' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#0f0d0b] border-r border-[var(--border)] flex flex-col z-50">
      {/* Logo */}
      <div className="px-6 py-7 border-b border-[var(--border)]">
        <Link href="/" className="block">
          <Image
            src="/logo.webp"
            alt="Rose Rock Sessions"
            width={500}
            height={166}
            priority
            className="w-full h-auto brightness-0 invert"
          />
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-[var(--accent)] text-white font-medium'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Library Section */}
        <div className="mt-8">
          <h3 className="px-3 mb-2 text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Your Library
          </h3>
          <ul className="space-y-1">
            {library.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-white font-medium'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Membership Badge */}
      <div className="m-4 p-4 rounded-xl bg-gradient-to-br from-[var(--accent)]/20 to-transparent border border-[var(--accent)]/30">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></div>
          <span className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wide">
            Founding Listener
          </span>
        </div>
        <p className="text-xs text-gray-400 mb-3">Member since May 2024</p>
        <Link
          href="/membership"
          className="text-xs text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors underline underline-offset-2"
        >
          View Membership
        </Link>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-[var(--border)] space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </Link>
        <button
          onClick={() => {
            // TODO: Implement sign out
            window.location.href = '/login';
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
