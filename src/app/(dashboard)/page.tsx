import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

// Mock data — will be replaced with real DB queries
const mockStats = {
  formsCount: 0,
  submissionsCount: 0,
  briefsCount: 0,
};

const mockSubmissions = [] as {
  id: string;
  clientName: string;
  formTitle: string;
  status: 'pending' | 'brief_ready';
  submittedAt: string;
}[];

export default function DashboardPage() {
  const hasData = mockStats.formsCount > 0;

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-ink mb-1">Dashboard</h1>
        <p className="text-muted text-sm">
          Welcome back! Here's what's happening with your clients.
        </p>
      </div>

      {hasData ? (
        <>
          {/* Stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Intake Forms', value: mockStats.formsCount, icon: '📋' },
              { label: 'Submissions', value: mockStats.submissionsCount, icon: '📥' },
              { label: 'Briefs Generated', value: mockStats.briefsCount, icon: '✨' },
            ].map((s) => (
              <Card key={s.label} padding="md">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted font-medium uppercase tracking-wide mb-1">
                      {s.label}
                    </p>
                    <p className="text-3xl font-bold text-ink font-serif">{s.value}</p>
                  </div>
                  <span className="text-2xl">{s.icon}</span>
                </div>
              </Card>
            ))}
          </div>

          {/* Recent submissions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl text-ink">Recent Submissions</h2>
              <Link href="/dashboard/forms">
                <Button variant="ghost" size="sm">View all forms →</Button>
              </Link>
            </div>
            {mockSubmissions.length > 0 ? (
              <div className="flex flex-col gap-3">
                {mockSubmissions.map((s) => (
                  <Card key={s.id} padding="md" className="hover:border-sand transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-sand/30 flex items-center justify-center text-ink text-sm font-semibold">
                          {s.clientName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-ink text-sm">{s.clientName}</p>
                          <p className="text-xs text-muted">{s.formTitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={s.status === 'brief_ready' ? 'success' : 'warning'}>
                          {s.status === 'brief_ready' ? 'Brief Ready' : 'Pending'}
                        </Badge>
                        <span className="text-xs text-muted">{s.submittedAt}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card padding="md" className="text-center py-10">
                <p className="text-muted text-sm">No submissions yet. Share your form link with a client!</p>
              </Card>
            )}
          </div>
        </>
      ) : (
        /* Empty state */
        <div className="flex flex-col items-center justify-center text-center py-24 max-w-md mx-auto">
          <div className="w-20 h-20 rounded-2xl bg-terracotta/10 flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C46A2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <h2 className="font-serif text-2xl text-ink mb-3">Create your first intake form</h2>
          <p className="text-muted text-sm leading-relaxed mb-8">
            Build a beautiful questionnaire, share the link with your client, and let Scriva handle the rest —
            from answers to AI-generated project brief.
          </p>
          <Link href="/dashboard/forms/new">
            <Button size="lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Create intake form
            </Button>
          </Link>
          <p className="text-xs text-muted mt-4">Free plan: up to 3 forms</p>
        </div>
      )}
    </div>
  );
}
