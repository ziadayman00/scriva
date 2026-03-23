import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

// Mock data — will be replaced with DB queries
const mockForms = [] as {
  id: string;
  title: string;
  slug: string;
  language: 'en' | 'ar';
  isActive: boolean;
  submissionsCount: number;
  createdAt: string;
}[];

export default function FormsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-ink mb-1">Your Forms</h1>
          <p className="text-muted text-sm">Manage your intake forms and share them with clients.</p>
        </div>
        <Link href="/dashboard/forms/new">
          <Button>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Form
          </Button>
        </Link>
      </div>

      {mockForms.length > 0 ? (
        <div className="flex flex-col gap-4">
          {mockForms.map((form) => (
            <Card key={form.id} padding="md" className="hover:border-sand transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center text-terracotta">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="font-medium text-ink">{form.title}</p>
                      <Badge variant={form.isActive ? 'success' : 'default'}>
                        {form.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                      <Badge variant="info">{form.language.toUpperCase()}</Badge>
                    </div>
                    <p className="text-xs text-muted">
                      scriva.app/f/{form.slug} · {form.submissionsCount} submissions · Created {form.createdAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">Copy link</Button>
                  <Link href={`/dashboard/forms/${form.id}`}>
                    <Button variant="secondary" size="sm">Edit</Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-24 max-w-md mx-auto">
          <div className="w-20 h-20 rounded-2xl bg-terracotta/10 flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C46A2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <h2 className="font-serif text-2xl text-ink mb-3">No forms yet</h2>
          <p className="text-muted text-sm leading-relaxed mb-8">
            Create your first intake form and start collecting structured requirements from your clients.
          </p>
          <Link href="/dashboard/forms/new">
            <Button size="lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Create your first form
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
