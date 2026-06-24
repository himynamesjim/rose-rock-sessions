import { AppShell } from '@/components/layout/AppShell';
import { SessionCard } from '@/components/ui/SessionCard';
import { sessions } from '@/lib/data';
import { History } from 'lucide-react';

export default function HistoryPage() {
  // Mock history - using reverse order of first 8 sessions
  const historySessions = sessions.slice(0, 8).reverse();

  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <History className="w-8 h-8 text-[var(--accent)]" />
            <h1 className="text-4xl font-bold text-white font-[family-name:var(--font-display)]">
              History
            </h1>
          </div>
          <p className="text-gray-400">
            Recently played sessions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {historySessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
