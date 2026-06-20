import { TrendingUp, Zap, Award, Globe, Shield } from 'lucide-react';

type Point = { label: string; detail?: string; bullets?: string[] };
type Pillar = { Icon: typeof TrendingUp; title: string; points: Point[] };

const PILLARS: Pillar[] = [
  {
    Icon: TrendingUp,
    title: 'Realized AI Value at Enterprise Level',
    points: [
      { label: 'Incremental to Topline ',   detail: 'Apparel, CPG | Cross-Sell & CLM Programs' },
      { label: 'Efficiency Gain', detail: 'Insurance,CPG | Claims & Invoice processing ' },
      { label: 'Cost Saving',   detail: 'Demand forecasting, Beat route planning | Global consumer health — Wellness Company' },
    ],
  },
  {
    Icon: Zap,
    title: 'Scalable, Economics-Conscious & Reusable AI For Production',
    points: [
      { label: 'Production-Grade ML', detail: 'Large-scale production cases in AI/ML across domains' },
      { label: 'Live Agentic AI',     detail: 'Multiple Agentic AI implementations live in production environments' },
      { label: 'Agentic Storefront',  detail: 'Reusable Pre-built prototype ready toolkits & APIs ready to use' },
    ],
  },
  {
    Icon: Award,
    title: 'Capability Coverage Across AI Lifecycle',
    points: [
      {
        label: 'One-Stop solution for entire AI lifecycle with coverage across:',
        bullets: [
          'Strategy',
          'Use case discovery and roadmap',
          'Rapid prototyping',
          'Implementation',
          'Operate',
          'Governance',
          'Training',
        ],
      },
    ],
  },
  {
    Icon: Globe,
    title: 'Cross-Domain & Cross-Industry AI Application Expertise',
    points: [
      {
        label: 'Leverage AI domain-width- abstract and benchmark',
        bullets: [
          'Apparel',
          'Hospital and Travel',
          'Grocery',
          'Auto and Auto parts',
          'CPG / FMCG',
          'BFSI',
          'QSR',
          'Cement and Pharma',
        ],
      },
    ],
  },
  {
    Icon: Shield,
    title: 'Flex Delivery model Adapted to client readiness and business problem at hand',
    points: [
      {
        label: 'Business first, Problem focused ,economics for the client-can engage in one or more ways',
        bullets: [
          'Full Value',
          'Rapid prototype',
          'Strategy only',
          'Training',
          'Advisor on all AI programs',
          'AI program adoption',
        ],
      },
    ],
  },
];

export default function WhySuited() {
  return (
    <section id="why-us" className="py-10 bg-cream-50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">Why Choose Us</span>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
            Why Illuminati Consulting
          </h2>
          <div className="divider-gold mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className="group flex flex-col rounded-2xl overflow-hidden border border-gold-500/25 shadow-sm hover:shadow-xl hover:border-gold-500/60 hover:-translate-y-2 transition-all duration-300 bg-white"
            >
              {/* Header strip — icon + title */}
              <div className="px-4 py-4 flex items-start gap-3 bg-gradient-to-r from-gold-500/18 to-gold-500/6 border-t-[3px] border-gold-500 min-h-[92px]">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-gold-500/25 group-hover:bg-gold-500/40 transition-colors duration-300 mt-0.5">
                  <p.Icon size={15} className="text-gold-600" />
                </div>
                <h3 className="text-[13px] font-bold text-navy-800 leading-snug">{p.title}</h3>
              </div>

              {/* Body — points */}
              <div className="flex-1 px-5 py-5">
                <ul className="space-y-4">
                  {p.points.map(pt => (
                    <li key={pt.label}>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                        <div className="text-sm font-bold text-gold-700">{pt.label}</div>
                      </div>
                      {pt.bullets ? (
                        <ul className="pl-3 mt-1.5 space-y-1.5">
                          {pt.bullets.map(b => (
                            <li key={b} className="flex items-start gap-2 text-sm text-navy-600/65 leading-relaxed">
                              <span className="text-gold-500 mt-0.5 flex-shrink-0">▸</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-navy-600/65 leading-relaxed pl-3">{pt.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
