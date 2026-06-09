'use client';

import { useState, useEffect } from 'react';
import EnterpriseCanvas from '@/components/EnterpriseCanvas';

/* ── Landing page — looping intro animation (hero) ─────────
   The global navbar stays fixed above this and fully usable.
   Clicking the navbar logo dispatches 'illuminati:replay-intro',
   which remounts the canvas here to replay the video in place. */
export default function LandingPage() {
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const replay = () => setReplayKey((k) => k + 1);
    window.addEventListener('illuminati:replay-intro', replay);
    return () => window.removeEventListener('illuminati:replay-intro', replay);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: '#030F0C' }}>
      <EnterpriseCanvas key={replayKey} />

    </div>
  );
}
