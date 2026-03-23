'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   SCRIVA — Landing Page v2
   Aesthetic: Editorial luxury × Swiss graphic precision
───────────────────────────────────────────────────────────────────────────── */

// ─── Feature data ──────────────────────────────────────────────────────────
const FEATURES = [
  {
    n: '01', title: 'Smart Intake Forms', tag: 'Drag & Drop',
    desc: 'Build adaptive questionnaires with conditional branching. Clients see only what matters.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
  },
  {
    n: '02', title: 'AI Brief Generation', tag: 'GPT-4o',
    desc: 'One click structures client answers into scope, deliverables, timeline, and risk flags.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
  },
  {
    n: '03', title: 'Shareable Links', tag: 'No Login',
    desc: 'Every form gets a unique URL. Your client clicks, fills in 4 minutes, submits. Done.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
      </svg>
    ),
  },
  {
    n: '04', title: 'Inline Editing', tag: 'Full Control',
    desc: 'Edit any section of the generated brief directly. Regenerate with one click if needed.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
  },
  {
    n: '05', title: 'Arabic RTL Support', tag: 'عربي',
    desc: 'Full right-to-left layout, Arabic confirmation screens, bilingual brief output.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
        <path d="M2 12h20"/>
      </svg>
    ),
  },
  {
    n: '06', title: 'Print-Ready Export', tag: 'PDF',
    desc: 'Export any brief as a print-optimised PDF. Attach it to contracts and proposals in seconds.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 6 2 18 2 18 9"/>
        <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/>
        <rect x="6" y="14" width="12" height="8"/>
      </svg>
    ),
  },
];

const HOW_STEPS = [
  {
    step: '01', title: 'Build your form',
    desc: 'Use the visual builder to craft intake questions with conditional logic. Any question type. Takes about five minutes, no code required.',
    meta: ['Drag & drop builder', 'Conditional branching', 'Arabic + English'],
  },
  {
    step: '02', title: 'Send the link',
    desc: 'Drop the unique URL into your proposal email or DM. Clients fill it without creating an account. Mobile-friendly, works anywhere.',
    meta: ['No client account needed', 'Mobile-optimised', 'Custom slug URL'],
  },
  {
    step: '03', title: 'Generate the brief',
    desc: 'When the client submits, hit "Generate Brief". GPT-4o reads every answer and structures them into a professional brief in seconds.',
    meta: ['Powered by GPT-4o', 'Structured JSON output', 'Editable per section'],
  },
  {
    step: '04', title: 'Ship with confidence',
    desc: 'Edit inline, print the PDF, attach it to your contract. Clear scope before the first invoice lands.',
    meta: ['Print-optimised PDF', 'Client-presentable', 'Inline editing'],
  },
];

const TICKER_ITEMS = [
  'Intake Forms', 'AI Briefs', 'Arabic RTL', 'Drag & Drop',
  'Shareable Links', 'Conditional Logic', 'PDF Export',
  'No Account Needed', 'GPT-4o', 'Bilingual',
];

// ─── Main component ────────────────────────────────────────────────────────
export default function LandingPage() {
  const cursorDot  = useRef<HTMLDivElement>(null);
  const cursorRing = useRef<HTMLDivElement>(null);
  const ringPos    = useRef({ x: 0, y: 0 });
  const mousePos   = useRef({ x: 0, y: 0 });
  const rafRef     = useRef<number>(0);

  // Custom cursor
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (cursorDot.current) {
        cursorDot.current.style.left = e.clientX + 'px';
        cursorDot.current.style.top  = e.clientY + 'px';
      }
    };
    const lerp = (start: number, end: number, t: number) => start + (end - start) * t;
    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.12);
      if (cursorRing.current) {
        cursorRing.current.style.left = ringPos.current.x + 'px';
        cursorRing.current.style.top  = ringPos.current.y + 'px';
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', onMove);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Custom cursor */}
      <div id="cursor-dot"  ref={cursorDot} />
      <div id="cursor-ring" ref={cursorRing} />

      {/* ── NAV ── */}
      <header className="nav-wrap">
        <nav className="nav-inner">
          <a href="/" className="wordmark">Scriva<span /></a>
          <ul className="nav-links">
            {([['Features', '#features'], ['How it works', '#how'], ['Pricing', '#pricing']] as [string, string][]).map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Link href="/login" className="btn-nav btn-ghost">Sign in</Link>
            <Link href="/login" className="btn-nav btn-solid">Get started</Link>
          </div>
        </nav>
      </header>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-grid-bg" />

        <div className="hero-content">
          {/* Left */}
          <div className="hero-left">
            <div className="hero-eyebrow reveal">
              <span className="hero-eyebrow-line" />
              Open beta — free for freelancers
            </div>
            <h1 className="hero-h1 reveal reveal-delay-1">
              Client onboarding,<br />
              <em>finally</em><br />
              <strong>structured.</strong>
            </h1>
            <p className="hero-sub reveal reveal-delay-2">
              Stop chasing briefs over WhatsApp. Scriva turns client answers into polished,
              AI-generated project briefs — in minutes.
            </p>
            <div className="hero-ctas reveal reveal-delay-3">
              <Link href="/login" className="btn-primary">
                Start for free
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </Link>
              <a href="#how" className="btn-secondary">
                See how it works
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right: product mockup */}
          <div className="hero-right reveal reveal-delay-2">
            <div className="hero-card-wrap">
              <div className="hero-card-accent" />
              <div className="hero-card">
                <div className="hero-card-topbar">
                  <div className="traffic-light" />
                  <div className="traffic-light" />
                  <div className="traffic-light" />
                  <div className="hero-card-url">app.scriva.io/f/design-brief-x8kp</div>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/>
                    <polyline points="16 6 12 2 8 6"/>
                    <line x1="12" y1="2" x2="12" y2="15"/>
                  </svg>
                </div>
                <div className="hero-card-body">
                  <div className="hero-progress-wrap">
                    <div className="hero-progress-bar">
                      <div className="hero-progress-fill" />
                    </div>
                    <span className="hero-progress-label">02 / 04</span>
                  </div>
                  <h2 className="hero-question">What's your expected timeline?</h2>
                  <p className="hero-question-hint">We'll shape the project scope around your schedule.</p>
                  <div className="hero-options">
                    {[
                      { label: 'Less than 1 week', sub: 'Rush delivery' },
                      { label: '2–3 weeks',         sub: 'Standard timeline', active: true },
                      { label: '1 month',           sub: 'Comfortable pace' },
                      { label: 'Flexible',          sub: 'No hard deadline' },
                    ].map((opt) => (
                      <div key={opt.label} className={`hero-option${opt.active ? ' active' : ''}`}>
                        <div>
                          <div className="hero-option-text">{opt.label}</div>
                          <div className="hero-option-sub">{opt.sub}</div>
                        </div>
                        {opt.active && (
                          <div className="hero-option-check">
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="hero-card-actions">
                    <button className="hero-back-btn">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Back
                    </button>
                    <button className="hero-next-btn">
                      Continue
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="hero-big-number">2</div>
            </div>
          </div>
        </div>

        {/* Ticker */}
        <div className="hero-ticker-row">
          <div className="ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="ticker-item">
                <span className="ticker-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div className="stats-strip">
        <div className="stats-inner">
          {([
            ['2,400+', 'Freelancers'],
            ['14,000+', 'Briefs generated'],
            ['~4 min', 'Per brief'],
            ['AR + EN', 'Bilingual'],
          ] as [string, string][]).map(([value, label]) => (
            <div key={label} className="stat-cell reveal">
              <div className="stat-value">{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROBLEM ── */}
      <section className="problem-section">
        <div className="problem-bg-num">∞</div>
        <div className="problem-inner">
          <div className="problem-left reveal">
            <div className="problem-label">The problem</div>
            <h2 className="problem-h2">
              Freelancers lose hours before a project <em>even starts.</em>
            </h2>
            <p className="problem-body">
              Back-and-forth messages, missing requirements, scope creep from day one — you end up
              building the wrong thing for the wrong budget.
            </p>
          </div>
          <div className="problem-right">
            {[
              'Requirements scattered across 12 WhatsApp messages',
              'Client "forgets" to mention the deadline was last week',
              'You write the same brief from scratch every single project',
              "Scope creep kills your margins before you've started",
            ].map((text, i) => (
              <div key={i} className={`problem-item reveal reveal-delay-${i + 1}`}>
                <span className="problem-num">0{i + 1}</span>
                <p className="problem-text">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="features-section">
        <div className="features-inner">
          <div className="features-header">
            <div className="features-header-left reveal">
              <div className="section-label">Features</div>
              <h2 className="section-h2">
                Everything you need to onboard <em>professionally.</em>
              </h2>
            </div>
            <div className="features-header-right reveal reveal-delay-1">
              <p className="features-header-desc">
                Six tools, one platform. From the first question to the final PDF, Scriva handles the
                entire client onboarding lifecycle so you can focus on the work.
              </p>
            </div>
          </div>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={f.n} className={`feature-cell reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="feature-num">
                  {f.n}
                  <div className="feature-icon">{f.icon}</div>
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-tag">{f.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="how-section">
        <div className="how-inner">
          <div className="how-header reveal">
            <div className="section-label">How it works</div>
            <h2 className="section-h2" style={{ maxWidth: 560 }}>
              From signup to brief in under <em>10 minutes.</em>
            </h2>
          </div>
          <div className="how-steps">
            {HOW_STEPS.map((s, i) => (
              <div key={s.step} className={`how-step reveal reveal-delay-${i + 1}`}>
                <div className="how-step-num">{s.step}</div>
                <div className="how-step-content">
                  <h3 className="how-step-title">{s.title}</h3>
                  <p className="how-step-desc">{s.desc}</p>
                </div>
                <div className="how-step-meta">
                  {s.meta.map((m) => (
                    <div key={m} className="how-meta-item">
                      <span className="how-meta-dot" />
                      {m}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="pricing-section">
        <div className="pricing-inner">
          <div className="pricing-left reveal">
            <div className="section-label">Pricing</div>
            <h2 className="section-h2">
              Simple,<br /><em>honest</em><br />pricing.
            </h2>
            <p className="pricing-left-desc">
              Start free with no credit card. Upgrade when your volume grows. No hidden fees, no
              annual lock-in.
            </p>
            <div className="pricing-guarantee">
              <div className="pricing-guarantee-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              14-day free trial on Pro · Cancel anytime
            </div>
            <div className="pricing-guarantee" style={{ marginTop: 8 }}>
              <div className="pricing-guarantee-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              No card required for free plan
            </div>
          </div>

          <div className="pricing-cards reveal reveal-delay-1">
            {/* Free */}
            <div className="pricing-card">
              <div className="pricing-card-header">
                <div>
                  <div className="pricing-tier">Free</div>
                  <div className="pricing-price"><sup>$</sup>0</div>
                  <div className="pricing-cadence">Forever free</div>
                </div>
              </div>
              <ul className="pricing-features">
                {['3 intake forms', 'Unlimited submissions', '5 AI briefs / month', 'Shareable links', 'Arabic + English'].map((f) => (
                  <li key={f} className="pricing-feature-item">
                    <span className="pricing-check">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/login" className="btn-plan btn-plan-outline">Get started free</Link>
            </div>

            {/* Pro */}
            <div className="pricing-card featured">
              <div style={{ position: 'absolute', top: 24, right: 24 }}>
                <span className="pricing-badge">Popular</span>
              </div>
              <div className="pricing-card-header">
                <div>
                  <div className="pricing-tier">Pro</div>
                  <div className="pricing-price"><sup>$</sup>19</div>
                  <div className="pricing-cadence">per month · cancel anytime</div>
                </div>
              </div>
              <ul className="pricing-features">
                {['Unlimited forms', 'Unlimited AI briefs', 'Custom branding', 'PDF export', 'Email notifications', 'Priority support'].map((f) => (
                  <li key={f} className="pricing-feature-item">
                    <span className="pricing-check" style={{ color: 'var(--terra)' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/login" className="btn-plan btn-plan-fill">Start 14-day free trial</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-bg-text">Brief.</div>
        <div className="cta-inner">
          <div className="reveal">
            <h2 className="cta-h2">
              Your next project starts with a <em>better brief.</em>
            </h2>
          </div>
          <div className="cta-right reveal reveal-delay-1">
            <p className="cta-desc">
              Join thousands of freelancers who stopped chasing client info and started shipping
              better projects. It takes five minutes to set up your first form.
            </p>
            <div className="cta-actions">
              <Link href="/login" className="btn-primary" style={{ justifyContent: 'center' }}>
                Get started free
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </Link>
            </div>
            <p className="cta-note">No credit card · Takes 5 minutes · Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-inner">
          <a href="/" className="wordmark" style={{ color: 'rgba(245,239,224,.4)', fontSize: 18 }}>
            Scriva<span />
          </a>
          <span className="footer-copy">© {new Date().getFullYear()} Scriva · Built for freelancers.</span>
          <ul className="footer-links">
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}