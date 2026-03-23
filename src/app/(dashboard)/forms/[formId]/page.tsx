import { Card } from '@/components/ui/Card';

// This page is a shell — populated fully in Plan 2
export default function FormEditorPage({
  params,
}: {
  params: Promise<{ formId: string }>;
}) {
  return (
    <div className="max-w-4xl">
      <h1 className="font-serif text-3xl text-ink mb-8">Form Editor</h1>
      <Card padding="lg" className="text-center py-16">
        <p className="text-muted text-sm">
          Form editor coming in Plan 2 — drag-and-drop questions, conditional logic, and more.
        </p>
      </Card>
    </div>
  );
}
