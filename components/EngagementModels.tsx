'use client';
import { useState } from 'react';

const ROLES = [
  {
    num: 1,
    title: 'Strategy',
    icon: '🎯',
    desc: 'AI Choices, Review and Audit of current AI and related tech landscape, Priorities & Roadmap',
  },
  {
    num: 2,
    title: 'Training',
    icon: '🎓',
    desc: 'Build awareness and team readiness towards AI across multiple personas — C-suite to field.',
  },
  {
    num: 3,
    title: 'Co-Delivery',
    icon: '🤝',
    desc: 'Joint execution with client teams — we embed alongside your people to build and ship together.',
  },
  {
    num: 4,
    title: 'Rapid Prototyping',
    icon: '⚡',
    desc: 'Prototype AI solutions at speed with actual data samples and keep it ready for fast iteration.',
  },
  {
    num: 5,
    title: 'Prototyping + Program Mgmt',
    icon: '🔧',
    desc: 'Prototype AI solutions AND Program-Manage the Implementation delivered by your client partners.',
  },
  {
    num: 6,
    title: 'Full Value Realization',
    icon: '🚀',
    desc: 'End-to-end AI implementation and scale — from strategy through production, fully owned by us.',
  },
] as const;

const GOLD      = '#C49528';
const GOLD_DARK = '#9E7818';
const GOLD_LITE = '#EEC84A';

interface Props { light?: boolean }

export default function EngagementModels({ light }: Props) {
  const [active, setActive] = useState(0);
  const cx = 110, cy = 110, r = 88;
  const n = ROLES.length;

  const bg      = light ? '#ffffff' : '#040F0D';
  const headTag = light ? GOLD_DARK : GOLD;
  const headH2  = light ? 'text-navy-800' : 'text-white';
  const divider = light
    ? `linear-gradient(90deg,${GOLD_DARK},${GOLD},${GOLD_DARK})`
    : `linear-gradient(90deg,${GOLD},${GOLD_LITE},${GOLD})`;
  const subText  = light ? 'text-navy-600/70' : 'text-white/50';
  const dotFill  = light ? '#FEF9EC' : '#030F0C';
  const roleDesc = light ? 'text-navy-600/65' : 'text-white/55';

  const rowBg = (isAct: boolean) => isAct
    ? (light ? 'rgba(201,168,76,0.07)' : 'rgba(201,168,76,0.08)')
    : 'transparent';
  const rowBorder = (isAct: boolean) => isAct
    ? (light ? 'rgba(201,168,76,0.40)' : 'rgba(201,168,76,0.35)')
    : (light ? 'rgba(201,168,76,0.12)' : 'rgba(201,168,76,0.08)');
  const roleColor = (isAct: boolean) => light
    ? (isAct ? '#0D1F3C' : '#4A5568')
    : (isAct ? '#FFFFFF' : 'rgba(255,255,255,0.75)');

  return (
    <section id="engagement-models" className="pt-4 pb-10" style={{ background: bg }}>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-6">
          <span className="text-sm font-bold tracking-[0.25em] uppercase" style={{ color: headTag }}>
            How We Engage
          </span>
          <h2 className={`mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold ${headH2}`}>
            Our Role in Your AI Journey
          </h2>
          <div className="mt-4 mx-auto"
               style={{ width: 60, height: 3, background: divider, borderRadius: 2 }} />
          <p className={`mt-5 max-w-xl mx-auto text-base ${subText}`}>
            Flex delivery adapted to your readiness — engage in one or more roles at any stage.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          <div className="flex-shrink-0" style={{ width: 240 }}>
            <svg viewBox="0 0 220 220" className="w-full">
              <circle cx={cx} cy={cy} r={r}
                fill="none" stroke={light ? 'rgba(201,168,76,0.30)' : 'rgba(201,168,76,0.18)'}
                strokeWidth="1.4" strokeDasharray="5 5" />

              {ROLES.map((role, i) => {
                const angle = (i / n) * 360 - 90;
                const rad   = angle * Math.PI / 180;
                const x     = cx + r * Math.cos(rad);
                const y     = cy + r * Math.sin(rad);
                const isAct = active === i;

                return (
                  <g key={role.num} onClick={() => setActive(i)} style={{ cursor: 'pointer' }}>
                    {isAct && (
                      <line x1={cx} y1={cy} x2={x} y2={y}
                            stroke={`${GOLD}45`} strokeWidth="1" strokeDasharray="3 3" />
                    )}
                    <circle cx={x} cy={y} r={isAct ? 9 : 6.5}
                            fill={isAct ? GOLD : dotFill}
                            stroke={GOLD}
                            strokeWidth={isAct ? 2.5 : 1.5}
                            style={{ transition: 'all 0.2s' }} />
                    <text x={x} y={y + 4} textAnchor="middle"
                          fill={isAct ? '#0D1F3C' : GOLD}
                          fontSize={isAct ? '9' : '8'}
                          fontFamily="Inter,sans-serif" fontWeight="700"
                          style={{ pointerEvents: 'none' }}>
                      {role.num}
                    </text>
                  </g>
                );
              })}

              <text x={cx} y={cy - 8} textAnchor="middle"
                    fill={light ? `rgba(154,120,48,0.85)` : `rgba(201,168,76,0.80)`} fontSize="10"
                    fontFamily="Playfair Display,serif" fontWeight="700">
                Our
              </text>
              <text x={cx} y={cy + 6} textAnchor="middle"
                    fill={light ? `rgba(154,120,48,0.85)` : `rgba(201,168,76,0.80)`} fontSize="10"
                    fontFamily="Playfair Display,serif" fontWeight="700">
                Roles
              </text>
            </svg>
          </div>

          <div className="flex-1 space-y-3">
            {ROLES.map((role, i) => {
              const isAct = active === i;
              return (
                <div key={role.num}
                     onClick={() => setActive(i)}
                     className="flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200"
                     style={{
                       background: rowBg(isAct),
                       border: `1px solid ${rowBorder(isAct)}`,
                     }}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                       style={{
                         background: isAct ? GOLD : (light ? 'rgba(201,168,76,0.12)' : 'rgba(201,168,76,0.10)'),
                         color:      isAct ? '#0D1F3C' : GOLD,
                         transition: 'all 0.2s',
                       }}>
                    {role.num}
                  </div>
                  <div>
                    <div className="mb-0.5">
                      <span className="text-base font-semibold" style={{ color: roleColor(isAct) }}>
                        {role.icon}  {role.title}
                      </span>
                    </div>
                    {isAct && (
                      <p className={`text-sm leading-relaxed mt-1 ${roleDesc}`}>{role.desc}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
