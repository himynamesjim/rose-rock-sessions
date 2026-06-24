import { AppShell } from '@/components/layout/AppShell';
import { SessionCard } from '@/components/ui/SessionCard';
import { sessions } from '@/lib/data';
import { Bookmark } from 'lucide-react';

export default function SavedSessionsPage() {
  // Mock saved sessions - using first 4 sessions
  const savedSessions = sessions.slice(0, 4);

  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Bookmark className="w-8 h-8 text-[var(--accent)]" />
            <h1 className="text-4xl font-bold text-white font-[family-name:var(--font-display)]">
              Saved Sessions
            </h1>
          </div>
          <p className="text-gray-400">
            Sessions you&apos;ve saved for later
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {savedSessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
