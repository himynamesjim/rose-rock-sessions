import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { AudioPlayer } from './AudioPlayer';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="h-full">
      <Sidebar />
      <TopBar />

      {/* Main Content Area */}
      <main className="ml-64 mt-16 mb-24 min-h-[calc(100vh-10rem)] overflow-y-auto">
        {children}
      </main>

      <AudioPlayer />
    </div>
  );
}
