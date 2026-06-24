import { AppShell } from '@/components/layout/AppShell';
import { SessionCard } from '@/components/ui/SessionCard';
import { sessions, currentUser } from '@/lib/data';
import { Download } from 'lucide-react';

export default function DownloadsPage() {
  const downloadedSessions = sessions.filter((s) =>
    currentUser.downloadedSessionIds.includes(s.id)
  );

  return (
    <AppShell>
      <div className="p-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Download className="w-8 h-8 text-[var(--accent)]" />
            <h1 className="text-4xl font-bold text-white font-[family-name:var(--font-display)]">
              Downloads
            </h1>
          </div>
          <p className="text-gray-400">
            {downloadedSessions.length} session{downloadedSessions.length !== 1 ? 's' : ''} downloaded
            for offline listening
          </p>
        </div>

        {downloadedSessions.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {downloadedSessions.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Download className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">
              No downloads yet
            </h3>
            <p className="text-gray-500">
              Download sessions to listen offline
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
