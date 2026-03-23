// Public intake form page — fully implemented in Plan 3
export default async function IntakeFormPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center">
        <div className="w-14 h-14 rounded-2xl bg-terracotta flex items-center justify-center mx-auto mb-6">
          <span className="text-white text-xl font-bold font-serif">S</span>
        </div>
        <h1 className="font-serif text-3xl text-ink mb-3">Form not found</h1>
        <p className="text-muted text-sm leading-relaxed">
          The form at <code className="bg-beige px-1.5 py-0.5 rounded text-xs font-mono">/f/{slug}</code> doesn't exist or is no longer active.
        </p>
      </div>
    </div>
  );
}
