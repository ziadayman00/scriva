import Link from 'next/link';
import { SidebarNav } from '@/components/dashboard/SidebarNav';
import { Badge } from '@/components/ui/Badge';
import { ScrivaWordmark } from '@/components/ui/Logo';

// Mock user — will be replaced with auth() session
const mockUser = {
  name: 'Ziad Ayman',
  email: 'ziad@example.com',
  image: null as string | null,
  plan: 'free' as 'free' | 'pro',
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-cream">
      {/* Sidebar */}
      <aside className="hidden md:flex w-60 flex-col fixed inset-y-0 left-0 border-r border-border-soft bg-cream z-30">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-border-soft">
          <Link href="/dashboard">
            <ScrivaWordmark size={28} textClassName="text-ink text-[17px]" />
          </Link>
        </div>

        {/* Nav */}
        <div className="flex-1 py-4 overflow-y-auto">
          <SidebarNav />
        </div>

        {/* User */}
        <div className="px-4 py-4 border-t border-border-soft">
          <div className="flex items-center gap-3">
            {mockUser.image ? (
              <img
                src={mockUser.image}
                alt={mockUser.name}
                className="w-9 h-9 rounded-full object-cover"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-sand/40 flex items-center justify-center text-ink text-sm font-semibold">
                {getInitials(mockUser.name)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink truncate">{mockUser.name}</p>
              <Badge variant={mockUser.plan === 'pro' ? 'pro' : 'default'} className="mt-0.5">
                {mockUser.plan === 'pro' ? 'Pro' : 'Free plan'}
              </Badge>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile topbar */}
      <div className="md:hidden fixed top-0 inset-x-0 h-14 bg-cream border-b border-border-soft z-30 flex items-center px-4">
        <ScrivaWordmark size={26} textClassName="text-ink text-[16px]" />
      </div>

      {/* Main content */}
      <main className="flex-1 md:ml-60 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8 md:py-10 pt-20 md:pt-10">
          {children}
        </div>
      </main>
    </div>
  );
}
