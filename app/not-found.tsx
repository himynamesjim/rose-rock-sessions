import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { Music } from 'lucide-react';

export default function NotFound() {
  return (
    <AppShell>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <Music className="w-20 h-20 text-gray-600 mb-6" />
        <h1 className="text-6xl font-bold text-white mb-4 font-[family-name:var(--font-display)]">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-gray-300 mb-4">
          Session Not Found
        </h2>
        <p className="text-gray-400 mb-8 max-w-md">
          Looks like this session hasn&apos;t been recorded yet. Head back to the
          archive to explore our collection.
        </p>
        <Link
          href="/"
          className="px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium rounded-lg transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </AppShell>
  );
}
