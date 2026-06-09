'use client';
import { useState } from 'react';

const GOLD = '#C49528';

const SEGMENTS = [
  {
    id: 'strategy',
    label: 'AI Strategy',
    color: '#0A0A0A',
    hover: '#1C1C1C',
    tagline: 'Chart your AI north star',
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
    tagline: 'Trust through transparency',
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
  {
    id: 'others',
    label: 'Others',
    color: '#0C0C0C',
    hover: '#1C1C1C',
    tagline: 'Advisory & leadership',
    items: [
      'Fractional CAO',
      'CXO Coaching (1:1)',
      'Small Group Coaching',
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

  const activeSegment = SEGMENTS.find(s => s.id === active)!;

  return (
    <section id="offerings" className="pt-4 pb-10 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-5">
          <span className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">
            
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
            Our AI Offerings
          </h2>
          <div className="divider-gold mt-4" />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Wheel */}
          <div className="flex-shrink-0 w-full max-w-[480px] mx-auto lg:mx-0">
            <svg viewBox="0 0 480 480" className="w-full drop-shadow-xl">
              <circle cx={cx} cy={cy} r={ro + 14} fill="none"
                stroke={`rgba(131, 130, 126, 0.12)`} strokeWidth="28" />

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
                          fill={isActive ? seg.hover : seg.color}
                          stroke={isActive ? GOLD : 'rgba(201,168,76,0.20)'}
                          strokeWidth={isActive ? 2 : 1}
                          style={{ transition: 'all 0.22s ease' }} />
                    {isActive && (
                      <path d={arcPath(cx, cy, ro + 1, ro + 12, a1, a2)}
                            fill={`${GOLD}25`} />
                    )}
                    <text x={labelPos.x} y={labelPos.y - (line2 ? 7 : 0)}
                          textAnchor="middle"
                          fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                          fontSize="11" fontFamily="Inter,sans-serif" fontWeight="700"
                          style={{ transition: 'fill 0.2s', pointerEvents: 'none' }}>
                      {line1}
                    </text>
                    {line2 && (
                      <text x={labelPos.x} y={labelPos.y + 8}
                            textAnchor="middle"
                            fill={isActive ? 'rgba(255,255,255,0.90)' : 'rgba(255,255,255,0.55)'}
                            fontSize="10" fontFamily="Inter,sans-serif" fontWeight="500"
                            style={{ transition: 'fill 0.2s', pointerEvents: 'none' }}>
                        {line2}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Centre */}
              <circle cx={cx} cy={cy} r={ri}
                fill="#FAFAF8" stroke={`rgba(201,168,76,0.35)`} strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r={ri - 10}
                fill="none" stroke={`rgba(201,168,76,0.12)`} strokeWidth="1" />
              <text x={cx} y={cy - 9} textAnchor="middle"
                    fill={`rgba(201,168,76,0.95)`} fontSize="14"
                    fontFamily="Playfair Display,serif" fontWeight="700">
                AI
              </text>
              <text x={cx} y={cy + 9} textAnchor="middle"
                    fill={`rgba(201,168,76,0.95)`} fontSize="14"
                    fontFamily="Playfair Display,serif" fontWeight="700">
                Offerings
              </text>
            </svg>
          </div>

          {/* Detail panel */}
          <div className="flex-1 min-h-[220px]">
            <div key={active} className="page-fade-in">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-8 rounded-full bg-gold-500" />
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-gold-600">
                  {activeSegment.tagline}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-navy-800 mb-5">
                {activeSegment.label}
              </h3>

              <ul className="space-y-3 mb-8">
                {activeSegment.items.map(item => (
                  <li key={item} className="flex items-center gap-3 group">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold-500" />
                    <span className="text-navy-600/75 text-base group-hover:text-navy-800 transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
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
