'use client';
import { useState } from 'react';

const GOLD = '#C49528';

const SEGMENTS = [
  {
    id: 'strategy',
    label: 'AI Strategy',
    color: '#0A0A0A',
    hover: '#1C1C1C',
    tagline: 'Chart your AI journey',
    items: [
      'AI CoE Design & Setup',
      'AI Use Case Roadmap',
      'AI Solution Design',
      'Rapid AI Prototyping',
      'AI Governance Setup',
    ],
  },
  {
    id: 'value',
    label: 'Value Realisation',
    color: '#0D0D0D',
    hover: '#1C1C1C',
    tagline: 'End-to-end value delivery',
    items: [
      'AI-led Operate',
      'Program Management',
      'Solution Implementation',
    ],
  },
  {
    id: 'audit',
    label: 'AI Audit',
    color: '#111111',
    hover: '#1C1C1C',
    tagline: 'Assess your AI landscape',
    items: [
      'SME-Led Audit',
      'Technical Audit',
      'Functional Audit',
    ],
  },
  {
    id: 'training',
    label: 'AI Training',
    color: '#0F0F0F',
    hover: '#1C1C1C',
    tagline: 'Elevate every layer',
    items: [
      'Enterprise AI Training',
      'C-Suite Workshops',
      'Field AI Adoption',
    ],
  },
] as const;

function polarXY(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg - 90) * (Math.PI / 180);
  const round = (v: number) => Math.round(v * 10000) / 10000;
  return { x: round(cx + r * Math.cos(rad)), y: round(cy + r * Math.sin(rad)) };
}

function arcPath(cx: number, cy: number, r1: number, r2: number, a1: number, a2: number) {
  const p1 = polarXY(cx, cy, r2, a1);
  const p2 = polarXY(cx, cy, r2, a2);
  const p3 = polarXY(cx, cy, r1, a2);
  const p4 = polarXY(cx, cy, r1, a1);
  const lg = a2 - a1 > 180 ? 1 : 0;
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${r2} ${r2} 0 ${lg} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${r1} ${r1} 0 ${lg} 0 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

export default function AIOfferingsWheel() {
  const [active, setActive] = useState<string>('strategy');
  const cx = 240, cy = 240;
  const ri = 82, ro = 200;
  const gap = 4;
  const n = SEGMENTS.length;
  const each = 360 / n;

  return (
    <section id="offerings" className="pt-1 pb-10 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-2">
          <span className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">
            
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
            Our AI Offerings
          </h2>
          <div className="divider-gold mt-4" />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">

          {/* Wheel */}
          <div className="flex-shrink-0 w-full max-w-[440px] mx-auto lg:mx-0 lg:-ml-5">
            <svg viewBox="0 0 480 480" className="w-full drop-shadow-xl">
              <defs>
                <linearGradient id="wheelGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F0D061" />
                  <stop offset="100%" stopColor="#C49528" />
                </linearGradient>
                <linearGradient id="wheelNavy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16294A" />
                  <stop offset="100%" stopColor="#0A1830" />
                </linearGradient>
              </defs>

              <circle cx={cx} cy={cy} r={ro + 14} fill="none"
                stroke={`rgba(201,168,76,0.10)`} strokeWidth="28" />

              {SEGMENTS.map((seg, i) => {
                const a1 = i * each + gap / 2;
                const a2 = (i + 1) * each - gap / 2;
                const mid = i * each + each / 2;
                const labelPos = polarXY(cx, cy, (ri + ro) / 2 + 2, mid);
                const isActive = active === seg.id;

                const words = seg.label.split(' ');
                const line1 = words[0];
                const line2 = words.slice(1).join(' ');

                return (
                  <g key={seg.id}
                     onMouseEnter={() => setActive(seg.id)}
                     style={{ cursor: 'pointer' }}>
                    <path d={arcPath(cx, cy, ri + 3, ro, a1, a2)}
                          fill={isActive ? 'url(#wheelGold)' : 'url(#wheelNavy)'}
                          stroke={GOLD}
                          strokeWidth={isActive ? 2.5 : 1.2}
                          style={{ transition: 'all 0.22s ease' }} />
                    {isActive && (
                      <path d={arcPath(cx, cy, ro + 1, ro + 12, a1, a2)}
                            fill={`${GOLD}33`} />
                    )}
                    <text x={labelPos.x} y={labelPos.y - (line2 ? 9 : 0)}
                          textAnchor="middle"
                          fill={isActive ? '#0A1830' : 'rgba(255,255,255,0.9)'}
                          fontSize="16" fontFamily="Inter,sans-serif" fontWeight="800"
                          style={{ transition: 'fill 0.2s', pointerEvents: 'none' }}>
                      {line1}
                    </text>
                    {line2 && (
                      <text x={labelPos.x} y={labelPos.y + 10}
                            textAnchor="middle"
                            fill={isActive ? 'rgba(10,24,48,0.88)' : 'rgba(255,255,255,0.68)'}
                            fontSize="13" fontFamily="Inter,sans-serif" fontWeight="600"
                            style={{ transition: 'fill 0.2s', pointerEvents: 'none' }}>
                        {line2}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Centre */}
              <circle cx={cx} cy={cy} r={ri}
                fill="#FAFAF8" stroke={`rgba(201,168,76,0.40)`} strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r={ri - 10}
                fill="none" stroke={`rgba(201,168,76,0.15)`} strokeWidth="1" />
              <text x={cx} y={cy - 4} textAnchor="middle"
                    fill={`rgba(196,149,40,0.98)`} fontSize="28"
                    fontFamily="Playfair Display,serif" fontWeight="700">
                AI
              </text>
              <text x={cx} y={cy + 22} textAnchor="middle"
                    fill={`rgba(196,149,40,0.98)`} fontSize="18"
                    fontFamily="Playfair Display,serif" fontWeight="700">
                Offerings
              </text>
            </svg>
          </div>

          {/* Detail boxes — all four side by side, faded by default; the
              segment hovered on the wheel glows gold and turns bold. */}
          <div className="flex-1 w-full grid grid-cols-2 lg:grid-cols-4 gap-3">
            {SEGMENTS.map(seg => {
              const isActive = active === seg.id;
              return (
                <div key={seg.id}
                     onMouseEnter={() => setActive(seg.id)}
                     className="rounded-2xl p-4 cursor-default transition-all duration-300"
                     style={{
                       background: isActive ? 'rgba(201,168,76,0.10)' : 'rgba(13,31,60,0.02)',
                       border: `1px solid ${isActive ? 'rgba(201,168,76,0.60)' : 'rgba(13,31,60,0.10)'}`,
                       boxShadow: isActive ? '0 0 24px rgba(201,168,76,0.32)' : 'none',
                       opacity: isActive ? 1 : 0.55,
                     }}>
                  <span className="block text-[11px] font-bold tracking-[0.18em] uppercase mb-3"
                        style={{ color: isActive ? '#9E7818' : 'rgba(13,31,60,0.45)' }}>
                    {seg.tagline}
                  </span>
                  <ul className="space-y-1.5">
                    {seg.items.map(item => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="flex-shrink-0 w-1 h-1 rounded-full mt-1.5"
                              style={{ background: isActive ? GOLD : 'rgba(13,31,60,0.30)' }} />
                        <span className="text-[12.5px] leading-snug"
                              style={{ color: isActive ? '#27324A' : 'rgba(13,31,60,0.50)', fontWeight: isActive ? 600 : 400 }}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-10 lg:hidden">
          {SEGMENTS.map(seg => (
            <button key={seg.id}
                    onClick={() => setActive(seg.id)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold border transition-all"
                    style={{
                      borderColor: active === seg.id ? GOLD : 'rgba(201,168,76,0.25)',
                      color:       active === seg.id ? GOLD : 'rgba(13,31,60,0.55)',
                      background:  active === seg.id ? `${GOLD}15` : 'transparent',
                    }}>
              {seg.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
