import { AppShell } from '@/components/layout/AppShell';
import { Check } from 'lucide-react';

export default function MembershipPage() {
  const tiers = [
    {
      name: 'Listener',
      price: '$9',
      period: 'month',
      description: 'Perfect for casual music lovers',
      features: [
        'Stream all sessions',
        'Create playlists',
        'Access to mobile app',
        'Ad-free listening',
      ],
    },
    {
      name: 'Founding Listener',
      price: '$19',
      period: 'month',
      description: 'Support the artists and get exclusive perks',
      features: [
        'Everything in Listener',
        'Download sessions for offline',
        'Early access to new sessions',
        'Exclusive behind-the-scenes content',
        'Priority event tickets',
        'Member-only Discord community',
        'Special badge and recognition',
      ],
      featured: true,
    },
  ];

  return (
    <AppShell>
      <div className="p-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4 font-[family-name:var(--font-display)]">
              Choose Your Membership
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Support Oklahoma&apos;s finest songwriters and get access to intimate,
              archival live sessions.
            </p>
          </div>

          {/* Tiers */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative bg-[var(--card)] rounded-2xl p-8 border-2 transition-all ${
                  tier.featured
                    ? 'border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20'
                    : 'border-[var(--border)] hover:border-[var(--accent)]/50'
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[var(--accent)] text-white text-sm font-bold uppercase tracking-wide rounded-full">
                    Current Plan
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2 font-[family-name:var(--font-display)]">
                  {tier.name}
                </h3>
                <p className="text-gray-400 mb-6">{tier.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">
                    {tier.price}
                  </span>
                  <span className="text-gray-400">/{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    tier.featured
                      ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  disabled={tier.featured}
                >
                  {tier.featured ? 'Current Plan' : 'Choose Plan'}
                </button>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="bg-gradient-to-r from-[var(--accent)]/20 to-transparent border border-[var(--accent)]/30 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4 font-[family-name:var(--font-display)]">
              Why Become a Founding Listener?
            </h2>
            <p className="text-gray-300 mb-4">
              Rose Rock Sessions is a passion project dedicated to preserving
              and sharing the intimate magic of live music. As a Founding
              Listener, you&apos;re not just getting access to exclusive content —
              you&apos;re directly supporting the artists and helping us continue to
              bring their music to the world.
            </p>
            <p className="text-gray-400 text-sm">
              This is a non-functional prototype. Payment and subscription
              management would be implemented in production.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
