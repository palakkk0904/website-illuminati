'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroPuzzle from '@/components/HeroPuzzle';

/* ── Landing page — scattered jigsaw hero ──────────────────
   The global navbar stays fixed above this and fully usable.
   Clicking the navbar logo dispatches 'illuminati:replay-intro',
   which remounts the hero here to replay its entrance in place.

   The puzzle animation is laid out for wide screens, so on phones
   (< md) we show a clean, static hero instead. */
export default function LandingPage() {
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const replay = () => setReplayKey((k) => k + 1);
    window.addEventListener('illuminati:replay-intro', replay);
    return () => window.removeEventListener('illuminati:replay-intro', replay);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: '#030F0C' }}>
      {/* Desktop / tablet — the animated jigsaw hero */}
      <div className="hidden md:block w-full h-full">
        <HeroPuzzle key={replayKey} />
      </div>

      {/* Mobile — clean static hero */}
      <div className="md:hidden">
        <MobileHero />
      </div>
    </div>
  );
}

function MobileHero() {
  return (
    <div
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center text-center px-6"
      style={{
        background:
          'radial-gradient(ellipse at 50% 36%, rgba(201,168,76,0.14), transparent 55%),' +
          'radial-gradient(ellipse at 50% 70%, rgba(0,90,68,0.14), transparent 60%),' +
          '#030F0C',
      }}
    >
      {/* logo with golden glow */}
      <div className="relative w-28 h-28 mb-6">
        <div
          className="absolute inset-[-40%] pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(245,212,135,0.55) 0%, rgba(201,168,76,0.18) 45%, rgba(201,168,76,0) 72%)', filter: 'blur(3px)' }}
        />
        <img
          src="/logo.png"
          alt="Illuminati Consulting"
          className="relative w-full h-full object-contain"
          style={{
            filter:
              'drop-shadow(0 0 6px rgba(245,212,135,0.9)) drop-shadow(0 0 18px rgba(201,168,76,0.6))',
          }}
        />
      </div>

      <h1 className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.9rem, 8vw, 2.6rem)' }}>
        Illuminati Consulting
      </h1>

      <div className="mx-auto my-4" style={{ width: 140, height: 1, background: 'linear-gradient(90deg, transparent, rgba(232,207,138,0.85), transparent)' }} />

      <p className="text-gold-300/90 tracking-[0.28em] uppercase text-xs mb-6">
        Insights&nbsp;·&nbsp;Action&nbsp;·&nbsp;Value
      </p>

      <p className="text-white/65 leading-relaxed max-w-sm mb-9" style={{ fontSize: '1rem' }}>
        A lot to solve? Let Illuminati&apos;s light turn your business problems into best-fit AI solutions.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xs">
        <Link
          href="/services"
          className="btn-gold w-full px-7 py-3 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2"
        >
          Explore Services <ArrowRight size={15} />
        </Link>
        <Link
          href="/home"
          className="w-full px-7 py-3 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 border border-gold-500/40 text-gold-300 hover:bg-gold-500/10 transition-colors"
        >
          About Us
        </Link>
      </div>
    </div>
  );
}
