import { Card } from '@/components/ui/Card';

// This page is a shell — populated fully in Plan 4
export default function SubmissionPage({
  params,
}: {
  params: Promise<{ formId: string; submissionId: string }>;
}) {
  return (
    <div className="max-w-5xl">
      <h1 className="font-serif text-3xl text-ink mb-8">Submission Detail</h1>
      <div className="grid grid-cols-5 gap-6">
        <Card padding="lg" className="col-span-2">
          <h2 className="font-serif text-lg text-ink mb-4">Client Answers</h2>
          <p className="text-muted text-sm">Q&A list coming in Plan 4.</p>
        </Card>
        <Card padding="lg" className="col-span-3">
          <h2 className="font-serif text-lg text-ink mb-4">Project Brief</h2>
          <p className="text-muted text-sm">AI brief generation coming in Plan 4.</p>
        </Card>
      </div>
    </div>
  );
}
