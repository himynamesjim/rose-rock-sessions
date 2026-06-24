import { AppShell } from '@/components/layout/AppShell';
import { SessionCard } from '@/components/ui/SessionCard';
import { sessions } from '@/lib/data';
import { Clock } from 'lucide-react';

export default function ListenLaterPage() {
  // Mock listen later sessions - using sessions 5-7
  const laterSessions = sessions.slice(4, 7);

  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-8 h-8 text-[var(--accent)]" />
            <h1 className="text-4xl font-bold text-white font-[family-name:var(--font-display)]">
              Listen Later
            </h1>
          </div>
          <p className="text-gray-400">
            Sessions queued up for your next listening session
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {laterSessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
