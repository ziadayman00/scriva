import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

// Mock user
const mockUser = {
  name: 'Ziad Ayman',
  email: 'ziad@example.com',
  image: null as string | null,
  plan: 'free' as 'free' | 'pro',
  createdAt: 'March 2026',
};

export default function SettingsPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-ink mb-1">Settings</h1>
        <p className="text-muted text-sm">Manage your account and subscription.</p>
      </div>

      {/* Profile */}
      <Card padding="md" className="mb-6">
        <div className="flex items-center gap-4">
          {mockUser.image ? (
            <img
              src={mockUser.image}
              alt={mockUser.name}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-sand/40 flex items-center justify-center text-ink text-xl font-semibold font-serif">
              {mockUser.name
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()}
            </div>
          )}
          <div>
            <h2 className="font-serif text-xl text-ink">{mockUser.name}</h2>
            <p className="text-muted text-sm">{mockUser.email}</p>
            <p className="text-xs text-muted mt-1">Member since {mockUser.createdAt}</p>
          </div>
        </div>
      </Card>

      {/* Plan */}
      <Card padding="md" className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-serif text-lg text-ink mb-1">Current Plan</h3>
            <div className="flex items-center gap-2">
              <Badge variant={mockUser.plan === 'pro' ? 'pro' : 'default'}>
                {mockUser.plan === 'pro' ? '✦ Pro' : 'Free'}
              </Badge>
              <span className="text-muted text-sm">
                {mockUser.plan === 'free'
                  ? '3 forms, 5 AI briefs/month'
                  : 'Unlimited forms & briefs'}
              </span>
            </div>
          </div>
          {mockUser.plan === 'free' && (
            <Button size="sm">Upgrade to Pro →</Button>
          )}
        </div>

        {mockUser.plan === 'free' && (
          <div className="bg-terracotta/5 border border-terracotta/20 rounded-xl p-4">
            <h4 className="font-serif text-base text-terracotta mb-2">Unlock with Pro</h4>
            <ul className="grid grid-cols-2 gap-2">
              {[
                'Unlimited forms',
                'Unlimited AI briefs',
                'Custom branding',
                'PDF export',
                'Email notifications',
                'Priority support',
              ].map((f) => (
                <li key={f} className="text-xs text-muted flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-terracotta/20 text-terracotta flex items-center justify-center text-[10px]">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      {/* Danger zone */}
      <Card padding="md" className="border-red-200">
        <h3 className="font-serif text-lg text-ink mb-1">Danger Zone</h3>
        <p className="text-muted text-sm mb-4">
          Deleting your account is irreversible. All forms, submissions, and briefs will be permanently removed.
        </p>
        <Button variant="danger" size="sm">Delete account</Button>
      </Card>
    </div>
  );
}
