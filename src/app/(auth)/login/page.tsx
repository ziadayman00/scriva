'use client';

import { useState } from 'react';
import Link from 'next/link';

/* ── Onboarding questions ───────────────────────────────────────────────── */
const QUESTIONS = [
  {
    id: 'role',
    question: 'How do you work?',
    hint: 'We\'ll tailor your experience around your workflow.',
    options: [
      { value: 'solo',    label: 'Solo freelancer',   sub: 'Just me, managing my own clients' },
      { value: 'agency',  label: 'Small agency',       sub: '2–10 person team, shared clients' },
      { value: 'studio',  label: 'Creative studio',    sub: 'Larger team with defined roles' },
    ],
  },
  {
    id: 'volume',
    question: 'How many projects a month?',
    hint: 'Helps us set the right defaults for your account.',
    options: [
      { value: '1-3',   label: '1 – 3 projects',    sub: 'Selective, high-touch work' },
      { value: '4-10',  label: '4 – 10 projects',   sub: 'Steady pipeline, fast turnarounds' },
      { value: '10+',   label: '10+ projects',       sub: 'High volume, repeat clients' },
    ],
  },
  {
    id: 'pain',
    question: 'Biggest pain right now?',
    hint: 'We\'ll surface the tools that fix this first.',
    options: [
      { value: 'brief',  label: 'Getting clear briefs', sub: 'Clients never explain what they want' },
      { value: 'scope',  label: 'Scope creep',          sub: 'Projects keep expanding without extra pay' },
      { value: 'time',   label: 'Admin overhead',       sub: 'Too much time on emails and follow-ups' },
    ],
  },
];

export default function LoginPage() {
  // 'auth' | 'q0' | 'q1' | 'q2' | 'done'
  const [step, setStep] = useState<'auth' | 'q0' | 'q1' | 'q2' | 'done'>('auth');
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const qIndex = step === 'q0' ? 0 : step === 'q1' ? 1 : step === 'q2' ? 2 : -1;
  const currentQ = qIndex >= 0 ? QUESTIONS[qIndex] : null;

  function selectOption(questionId: string, value: string) {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }

  function next() {
    if (step === 'q0') setStep('q1');
    else if (step === 'q1') setStep('q2');
    else if (step === 'q2') setStep('done');
  }

  function skip() {
    if (step === 'done') return;
    // Jump straight to done
    window.location.href = '/dashboard';
  }

  // If done, redirect
  if (step === 'done') {
    if (typeof window !== 'undefined') window.location.href = '/dashboard';
    return null;
  }

  return (
    <div className="login-root">
      {/* ── Left panel — rich visual ── */}
      <div className="login-left">
        {/* Ambient blobs */}
        <div className="ll-blob ll-blob-1" />
        <div className="ll-blob ll-blob-2" />

        {/* Grid overlay */}
        <div className="login-grid-overlay" />

        <div className="login-left-inner">
          {/* Wordmark */}
          <Link href="/" className="wordmark ll-wordmark">
            Scriva<span />
          </Link>

          {/* ── Hero text ── */}
          <div className="ll-headline">
            <div className="ll-eyebrow">
              <span className="ll-eyebrow-dot" />
              AI-powered client briefs
            </div>
            <h2 className="ll-h2">
              Stop chasing.<br />
              Start <em>shipping.</em>
            </h2>
          </div>

          {/* ── Floating brief card ── */}
          <div className="ll-card">
            {/* Card top bar */}
            <div className="ll-card-bar">
              <div className="ll-bar-dot" /><div className="ll-bar-dot" /><div className="ll-bar-dot" />
              <span className="ll-bar-label">Brand Identity Brief · Generated in 12s</span>
              <span className="ll-bar-badge">✓ Ready</span>
            </div>

            {/* Card body — sections */}
            <div className="ll-card-body">
              <div className="ll-brief-section">
                <div className="ll-brief-label">Project scope</div>
                <div className="ll-brief-text">Full brand identity system — logo, colour palette, typography, stationery suite. 3-week delivery.</div>
              </div>
              <div className="ll-divider" />
              <div className="ll-brief-row">
                <div className="ll-brief-chip">
                  <span className="ll-chip-dot chip-terra" />Budget: $3,200
                </div>
                <div className="ll-brief-chip">
                  <span className="ll-chip-dot chip-gold" />Deadline: Apr 10
                </div>
                <div className="ll-brief-chip">
                  <span className="ll-chip-dot chip-slate" />Revisions: 2
                </div>
              </div>
              <div className="ll-divider" />
              <div className="ll-brief-section">
                <div className="ll-brief-label">Risk flags</div>
                <div style={{ display:'flex', flexDirection:'column', gap: 4 }}>
                  <div className="ll-flag">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                    No existing brand assets provided
                  </div>
                  <div className="ll-flag">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                    Client hasn&apos;t confirmed final stakeholders
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Floating stat badges ── */}
          <div className="ll-stat-row">
            <div className="ll-stat">
              <span className="ll-stat-value">2,400+</span>
              <span className="ll-stat-label">Freelancers</span>
            </div>
            <div className="ll-stat-sep" />
            <div className="ll-stat">
              <span className="ll-stat-value">~12s</span>
              <span className="ll-stat-label">Per brief</span>
            </div>
            <div className="ll-stat-sep" />
            <div className="ll-stat">
              <span className="ll-stat-value">14k+</span>
              <span className="ll-stat-label">Briefs sent</span>
            </div>
          </div>

          {/* ── Social proof avatars ── */}
          <div className="ll-proof">
            <div className="ll-avatars">
              {['ZA','MR','SF','KL','JT'].map(initials => (
                <div key={initials} className="ll-avatar">{initials}</div>
              ))}
            </div>
            <p className="ll-proof-copy">
              Trusted by freelancers across Egypt, UAE, and beyond.
            </p>
          </div>
        </div>
      </div>

      {/* ── Right panel — auth / onboarding ── */}
      <div className="login-right">
        <div className="login-form-wrap">

          {/* ── AUTH STEP ── */}
          {step === 'auth' && (
            <div className="login-panel">
              <div className="login-panel-header">
                <div className="section-label" style={{ marginBottom: 12 }}>Welcome</div>
                <h1 className="login-h1">Sign in to Scriva</h1>
                <p className="login-sub">Start turning client chaos into clean project briefs.</p>
              </div>

              {/* Google */}
              <button
                className="login-google-btn"
                onClick={() => setStep('q0')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <div className="login-divider">
                <div className="login-divider-line" />
                <span className="login-divider-text">or</span>
                <div className="login-divider-line" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="login-input"
                />
                <button disabled className="login-email-btn">
                  Continue with email
                  <span style={{ fontSize: 10, opacity: 0.5, marginLeft: 6 }}>(coming soon)</span>
                </button>
              </div>

              <p className="login-legal">
                By signing in you agree to our{' '}
                <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.
              </p>

              <Link href="/" className="login-back">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
                Back to home
              </Link>
            </div>
          )}

          {/* ── ONBOARDING STEPS ── */}
          {currentQ && (
            <div className="login-panel">
              {/* Progress dots */}
              <div className="onboard-progress">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`onboard-dot${i === qIndex ? ' active' : i < qIndex ? ' done' : ''}`}
                  />
                ))}
              </div>

              <div className="login-panel-header">
                <div className="section-label" style={{ marginBottom: 12 }}>
                  {qIndex + 1} of {QUESTIONS.length}
                </div>
                <h1 className="login-h1">{currentQ.question}</h1>
                <p className="login-sub">{currentQ.hint}</p>
              </div>

              <div className="onboard-options">
                {currentQ.options.map(opt => {
                  const selected = answers[currentQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      className={`onboard-option${selected ? ' selected' : ''}`}
                      onClick={() => selectOption(currentQ.id, opt.value)}
                    >
                      <div>
                        <div className="onboard-option-label">{opt.label}</div>
                        <div className="onboard-option-sub">{opt.sub}</div>
                      </div>
                      {selected && (
                        <div className="onboard-check">
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="onboard-actions">
                <button
                  className="btn-primary"
                  style={{ flex: 1 }}
                  onClick={next}
                  disabled={!answers[currentQ.id]}
                >
                  {qIndex < QUESTIONS.length - 1 ? 'Next' : 'Get started'}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
                <button className="onboard-skip" onClick={skip}>
                  Skip all
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        /* Restore normal cursor — globals.css hides it for the landing page */
        body { cursor: auto !important; }
        * { cursor: auto !important; }
        a, button { cursor: pointer !important; }
        input { cursor: text !important; }
        [disabled] { cursor: not-allowed !important; }

        .login-root {
          min-height: 100svh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: var(--cream);
        }

        /* ── Left panel ── */
        .login-left {
          background: var(--ink);
          position: relative;
          overflow: hidden;
        }
        .login-left-inner {
          position: relative; z-index: 2;
          height: 100%;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          gap: 28px;
          padding: 48px;
        }
        .login-grid-overlay {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
          z-index: 1;
        }

        /* Ambient blobs */
        .ll-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .ll-blob-1 {
          width: 340px; height: 340px;
          background: rgba(184, 92, 42, 0.12);
          top: -60px; right: -80px;
        }
        .ll-blob-2 {
          width: 280px; height: 280px;
          background: rgba(201, 168, 76, 0.07);
          bottom: 60px; left: -60px;
        }

        /* Wordmark on left */
        .ll-wordmark {
          color: var(--cream) !important;
          margin-bottom: 0;
        }
        .ll-wordmark span { background: var(--terra) !important; }

        /* Headline */
        .ll-headline { margin-bottom: 4px; }
        .ll-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: var(--mono);
          font-size: 9px;
          letter-spacing: .2em;
          text-transform: uppercase;
          color: rgba(245,239,224,.35);
          margin-bottom: 14px;
        }
        .ll-eyebrow-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--terra);
          flex-shrink: 0;
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: .5; transform: scale(.7); }
        }
        .ll-h2 {
          font-family: var(--serif);
          font-weight: 300;
          font-size: clamp(28px, 2.8vw, 42px);
          line-height: 1.05;
          letter-spacing: -.02em;
          color: var(--cream);
        }
        .ll-h2 em { font-style: italic; color: var(--terra); }

        /* ── Brief product card ── */
        .ll-card {
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 6px;
          overflow: hidden;
          backdrop-filter: blur(8px);
          flex: 1;
          max-height: 340px;
        }
        .ll-card-bar {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          background: rgba(255,255,255,.04);
          border-bottom: 1px solid rgba(255,255,255,.07);
        }
        .ll-bar-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,.12);
        }
        .ll-bar-label {
          font-family: var(--mono);
          font-size: 9px;
          letter-spacing: .1em;
          color: rgba(245,239,224,.3);
          margin-left: 6px;
          flex: 1;
        }
        .ll-bar-badge {
          font-family: var(--mono);
          font-size: 9px;
          letter-spacing: .1em;
          color: #6fcf97;
          background: rgba(111,207,151,.12);
          border: 1px solid rgba(111,207,151,.2);
          padding: 2px 8px;
          border-radius: 2px;
        }
        .ll-card-body { padding: 20px; display: flex; flex-direction: column; gap: 14px; }
        .ll-brief-section { display: flex; flex-direction: column; gap: 6px; }
        .ll-brief-label {
          font-family: var(--mono);
          font-size: 8px;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: rgba(245,239,224,.25);
        }
        .ll-brief-text {
          font-size: 12px;
          color: rgba(245,239,224,.65);
          line-height: 1.6;
        }
        .ll-divider { height: 1px; background: rgba(255,255,255,.06); }
        .ll-brief-row { display: flex; gap: 6px; flex-wrap: wrap; }
        .ll-brief-chip {
          display: inline-flex; align-items: center; gap: 5px;
          font-family: var(--mono);
          font-size: 9px;
          color: rgba(245,239,224,.5);
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.07);
          padding: 4px 8px;
          border-radius: 2px;
        }
        .ll-chip-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .chip-terra { background: var(--terra); }
        .chip-gold  { background: var(--gold); }
        .chip-slate { background: #4A6FA5; }
        .ll-flag {
          display: flex; align-items: flex-start; gap: 7px;
          font-size: 11px;
          color: rgba(245,239,224,.4);
          line-height: 1.4;
        }
        .ll-flag svg { flex-shrink: 0; margin-top: 1px; color: rgba(201,168,76,.7); }

        /* ── Stat strip ── */
        .ll-stat-row {
          display: flex; align-items: center; gap: 0;
          background: rgba(255,255,255,.03);
          border: 1px solid rgba(255,255,255,.07);
          border-radius: 4px;
          padding: 14px 20px;
        }
        .ll-stat { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: 1; }
        .ll-stat-value {
          font-family: var(--serif);
          font-size: 22px;
          font-weight: 300;
          color: var(--cream);
          letter-spacing: -.02em;
        }
        .ll-stat-label {
          font-family: var(--mono);
          font-size: 8px;
          letter-spacing: .15em;
          text-transform: uppercase;
          color: rgba(245,239,224,.3);
        }
        .ll-stat-sep { width: 1px; height: 32px; background: rgba(255,255,255,.08); }

        /* ── Avatar proof ── */
        .ll-proof {
          display: flex; align-items: center; gap: 14px;
          margin-top: auto;
        }
        .ll-avatars { display: flex; }
        .ll-avatar {
          width: 28px; height: 28px;
          border-radius: 50%;
          background: rgba(184,92,42,.25);
          border: 2px solid var(--ink);
          display: flex; align-items: center; justify-content: center;
          font-family: var(--mono);
          font-size: 8px;
          letter-spacing: .05em;
          color: rgba(245,239,224,.6);
          margin-left: -8px;
          flex-shrink: 0;
        }
        .ll-avatar:first-child { margin-left: 0; }
        .ll-proof-copy {
          font-size: 11px;
          color: rgba(245,239,224,.3);
          line-height: 1.5;
        }


        /* ── Right panel ── */
        .login-right {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 32px;
          overflow-y: auto;
        }
        .login-form-wrap {
          width: 100%;
          max-width: 400px;
        }
        .login-panel {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .login-panel-header { display: flex; flex-direction: column; gap: 0; }
        .login-h1 {
          font-family: var(--serif);
          font-weight: 300;
          font-size: clamp(28px, 3vw, 40px);
          line-height: 1.05;
          letter-spacing: -.02em;
          color: var(--ink);
          margin-bottom: 10px;
        }
        .login-sub {
          font-size: 14px;
          color: var(--muted);
          line-height: 1.65;
        }

        /* Google button */
        .login-google-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          padding: 13px 20px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 3px;
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .08em;
          text-transform: uppercase;
          color: var(--ink);
          cursor: none;
          transition: all .2s;
        }
        .login-google-btn:hover {
          background: var(--parchment);
          border-color: var(--muted);
          box-shadow: 0 4px 16px rgba(17,16,8,.06);
        }

        /* Divider */
        .login-divider {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .login-divider-line {
          flex: 1;
          height: 1px;
          background: var(--border);
        }
        .login-divider-text {
          font-family: var(--mono);
          font-size: 9px;
          letter-spacing: .2em;
          text-transform: uppercase;
          color: var(--muted);
        }

        /* Email input */
        .login-input {
          width: 100%;
          padding: 12px 14px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 3px;
          font-family: var(--sans);
          font-size: 14px;
          color: var(--ink);
          outline: none;
          transition: border-color .15s, box-shadow .15s;
        }
        .login-input::placeholder { color: var(--muted); }
        .login-input:focus { border-color: var(--terra); box-shadow: 0 0 0 3px rgba(184,92,42,.08); }

        /* Email button */
        .login-email-btn {
          width: 100%;
          padding: 12px;
          background: var(--ink);
          color: var(--white);
          border: none;
          border-radius: 3px;
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: .08em;
          text-transform: uppercase;
          opacity: 0.35;
          cursor: not-allowed;
        }

        /* Legal */
        .login-legal {
          font-size: 11px;
          color: var(--muted);
          text-align: center;
          line-height: 1.7;
        }
        .login-legal a {
          color: var(--ink);
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .login-legal a:hover { color: var(--terra); }

        /* Back */
        .login-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--mono);
          font-size: 10px;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--muted);
          text-decoration: none;
          transition: color .15s;
          align-self: center;
        }
        .login-back:hover { color: var(--ink); }

        /* ── Onboarding ── */
        .onboard-progress {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .onboard-dot {
          width: 24px; height: 2px;
          background: var(--border);
          border-radius: 1px;
          transition: background .2s, width .2s;
        }
        .onboard-dot.active { background: var(--terra); width: 40px; }
        .onboard-dot.done { background: var(--ink); }

        .onboard-options {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .onboard-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 16px 18px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 3px;
          text-align: left;
          cursor: none;
          transition: all .15s;
        }
        .onboard-option:hover {
          border-color: var(--muted);
          background: var(--parchment);
        }
        .onboard-option.selected {
          border-color: var(--terra);
          background: var(--terra-pale);
        }
        .onboard-option-label {
          font-size: 14px;
          font-weight: 500;
          color: var(--ink);
          margin-bottom: 2px;
        }
        .onboard-option-sub {
          font-size: 12px;
          color: var(--muted);
        }
        .onboard-check {
          width: 20px; height: 20px;
          border-radius: 50%;
          background: var(--terra);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .onboard-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .onboard-skip {
          font-family: var(--mono);
          font-size: 10px;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--muted);
          background: none;
          border: none;
          cursor: none;
          transition: color .15s;
          white-space: nowrap;
          padding: 14px 0;
        }
        .onboard-skip:hover { color: var(--ink); }

        .btn-primary:disabled {
          opacity: 0.35;
          cursor: not-allowed;
          pointer-events: none;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .login-root { grid-template-columns: 1fr; }
          .login-left { display: none; }
          .login-right { padding: 48px 24px; }
        }
      `}</style>
    </div>
  );
}
