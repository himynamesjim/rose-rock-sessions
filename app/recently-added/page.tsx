import { AppShell } from '@/components/layout/AppShell';
import { SessionCard } from '@/components/ui/SessionCard';
import { sessions } from '@/lib/data';

export default function RecentlyAddedPage() {
  const recentSessions = sessions.filter((s) => s.isNew);

  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 font-[family-name:var(--font-display)]">
            Recently Added
          </h1>
          <p className="text-gray-400">
            The latest sessions from our listening room
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {recentSessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
