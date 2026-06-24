import { AppShell } from '@/components/layout/AppShell';
import { Settings, User, Bell, Lock, CreditCard } from 'lucide-react';

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Settings className="w-8 h-8 text-[var(--accent)]" />
              <h1 className="text-4xl font-bold text-white font-[family-name:var(--font-display)]">
                Settings
              </h1>
            </div>
            <p className="text-gray-400">
              Manage your account and preferences
            </p>
          </div>

          <div className="space-y-6">
            {/* Account Section */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-5 h-5 text-[var(--accent)]" />
                <h2 className="text-xl font-bold text-white font-[family-name:var(--font-display)]">
                  Account
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Display Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Matt R."
                    className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="matt@example.com"
                    className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Notifications Section */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Bell className="w-5 h-5 text-[var(--accent)]" />
                <h2 className="text-xl font-bold text-white font-[family-name:var(--font-display)]">
                  Notifications
                </h2>
              </div>
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-gray-300">New session releases</span>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-gray-300">Artist announcements</span>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-gray-300">Weekly highlights</span>
                  <input type="checkbox" className="w-5 h-5" />
                </label>
              </div>
            </div>

            {/* Security Section */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-5 h-5 text-[var(--accent)]" />
                <h2 className="text-xl font-bold text-white font-[family-name:var(--font-display)]">
                  Security
                </h2>
              </div>
              <button className="px-4 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-lg transition-colors">
                Change Password
              </button>
            </div>

            {/* Billing Section */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-5 h-5 text-[var(--accent)]" />
                <h2 className="text-xl font-bold text-white font-[family-name:var(--font-display)]">
                  Billing
                </h2>
              </div>
              <p className="text-gray-400 mb-4">
                Current Plan: Founding Listener ($19/month)
              </p>
              <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors">
                Manage Subscription
              </button>
            </div>
          </div>

          <p className="text-xs text-gray-500 text-center mt-8">
            This is a non-functional prototype. Settings would be fully functional in production.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
