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
  const [active, setActive] = useState<number | null>(null);

  const bg      = light ? '#ffffff' : '#040F0D';
  const headTag = light ? GOLD_DARK : GOLD;
  const headH2  = light ? 'text-navy-800' : 'text-white';
  const divider = light
    ? `linear-gradient(90deg,${GOLD_DARK},${GOLD},${GOLD_DARK})`
    : `linear-gradient(90deg,${GOLD},${GOLD_LITE},${GOLD})`;
  const roleDesc = light ? 'text-navy-600/70' : 'text-white/60';

  const cardBase   = light ? '#ffffff' : 'rgba(255,255,255,0.02)';
  const cardActive = light ? 'rgba(201,168,76,0.06)' : 'rgba(201,168,76,0.07)';
  const titleColor = light ? '#0D1F3C' : '#FFFFFF';

  return (
    <section id="engagement-models" className="pt-4 pb-12" style={{ background: bg }}>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <span className="text-sm font-bold tracking-[0.25em] uppercase" style={{ color: headTag }}>
            How We Engage
          </span>
          <h2 className={`mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold ${headH2}`}>
            Our Role in Your AI Journey
          </h2>
          <div className="mt-4 mx-auto"
               style={{ width: 60, height: 3, background: divider, borderRadius: 2 }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ROLES.map((role, i) => {
            const isAct = active === i;
            return (
              <div key={role.num}
                   onMouseEnter={() => setActive(i)}
                   onMouseLeave={() => setActive(null)}
                   className="group relative rounded-2xl p-6 cursor-default transition-all duration-300"
                   style={{
                     background: isAct ? cardActive : cardBase,
                     border: `1px solid ${isAct ? 'rgba(201,168,76,0.65)' : 'rgba(201,168,76,0.35)'}`,
                     boxShadow: isAct
                       ? '0 12px 32px rgba(201,168,76,0.28), 0 0 0 1px rgba(201,168,76,0.25)'
                       : '0 0 18px rgba(201,168,76,0.14)',
                     transform: isAct ? 'translateY(-3px)' : 'none',
                   }}>

                {/* Step connector chevron (desktop, not last in row) */}
                <span aria-hidden
                      className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 text-lg"
                      style={{ color: light ? 'rgba(201,168,76,0.35)' : 'rgba(201,168,76,0.30)' }}>
                  {(i + 1) % 3 !== 0 && i !== ROLES.length - 1 ? '›' : ''}
                </span>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center font-bold text-lg font-[family-name:var(--font-playfair)]"
                       style={{
                         background: isAct
                           ? `linear-gradient(135deg, ${GOLD}, ${GOLD_LITE})`
                           : (light ? 'rgba(201,168,76,0.10)' : 'rgba(201,168,76,0.10)'),
                         color: isAct ? '#0D1F3C' : GOLD,
                         transition: 'all 0.3s',
                       }}>
                    {role.num}
                  </div>
                  <span className="text-2xl select-none" style={{ filter: 'grayscale(1)' }}>{role.icon}</span>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-playfair)] leading-tight"
                      style={{ color: titleColor }}>
                    {role.title}
                  </h3>
                </div>
                <p className={`text-sm leading-relaxed ${roleDesc}`}>
                  {role.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
