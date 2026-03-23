'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function NewFormPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) return;
    setIsLoading(true);
    // Will call createForm server action once auth/DB is wired
    await new Promise((r) => setTimeout(r, 800)); // mock delay
    setIsLoading(false);
    router.push('/dashboard/forms');
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-ink mb-1">Create a new form</h1>
        <p className="text-muted text-sm">
          Give your intake form a name and choose the language for your clients.
        </p>
      </div>

      <Card padding="lg">
        <div className="flex flex-col gap-6">
          <Input
            label="Form title"
            placeholder="e.g. Website Design Intake, Brand Identity Brief"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            hint="Your clients won't see this — it's just for your reference."
          />

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-ink">Client language</label>
            <div className="grid grid-cols-2 gap-3">
              {(['en', 'ar'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={[
                    'flex flex-col items-start gap-1 p-4 rounded-xl border text-left transition-all duration-150',
                    language === lang
                      ? 'border-terracotta bg-terracotta/5 text-terracotta'
                      : 'border-border-soft text-ink hover:border-sand',
                  ].join(' ')}
                >
                  <span className="text-xl">{lang === 'en' ? '🇬🇧' : '🇸🇦'}</span>
                  <span className="font-medium text-sm">{lang === 'en' ? 'English' : 'Arabic'}</span>
                  <span className="text-xs opacity-70">
                    {lang === 'en' ? 'Left-to-right layout' : 'Right-to-left layout'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              onClick={handleCreate}
              isLoading={isLoading}
              disabled={!title.trim()}
              className="flex-1"
            >
              Create form & add questions →
            </Button>
            <Button
              variant="ghost"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
