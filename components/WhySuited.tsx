import { TrendingUp, Zap, Award, Globe, Shield } from 'lucide-react';

const PILLARS = [
  {
    Icon: TrendingUp,
    title: 'Realized AI Value at Enterprise Level',
    points: [
      { label: 'Topline Growth',   detail: 'Apparel, CPG, Cross-Sell & CLM — revenue uplift via AI personalisation and demand sensing.' },
      { label: 'Efficiency Gains', detail: 'Insurance, Claims & Invoice processing — faster ops, fewer errors, lower cost-per-transaction.' },
      { label: 'Cost Reduction',   detail: 'Demand forecasting, route planning, consumer health — AI cutting waste at every layer.' },
    ],
  },
  {
    Icon: Zap,
    title: 'Scalable, Economics-Conscious & Reusable AI',
    points: [
      { label: 'Production-Grade ML', detail: 'Large-scale AI/ML deployed in production across multiple domains and industries.' },
      { label: 'Live Agentic AI',     detail: 'Multiple Agentic AI implementations actively running in enterprise environments.' },
      { label: 'Agentic Storefront',  detail: 'Pre-built toolkits & APIs ready for rapid deployment — accelerating time to value.' },
    ],
  },
  {
    Icon: Award,
    title: 'Coverage Across the Full AI Lifecycle',
    points: [
      { label: 'One-Stop Partner', detail: 'Strategy to production — use cases, prototyping, implementation, governance, and training under one roof.' },
      { label: 'Build & Scale',    detail: 'From proof-of-concept to full scale — we own the journey end-to-end.' },
      { label: 'Continuous Value', detail: 'Governance and performance monitoring baked into every engagement.' },
    ],
  },
  {
    Icon: Globe,
    title: 'Cross-Domain & Cross-Industry Depth',
    points: [
      { label: 'Retail & Consumer',  detail: 'Apparel, CPG / FMCG, Grocery, QSR — deep expertise across the consumer value chain.' },
      { label: 'BFSI',               detail: 'Insurance, Banking, Claims — AI built to meet regulatory and compliance needs.' },
      { label: 'Industrials & More', detail: 'Hospitality, Auto, Cement, Pharma — we speak your business language, not AI jargon.' },
    ],
  },
  {
    Icon: Shield,
    title: 'Flex Delivery Adapted to Your Needs',
    points: [
      { label: 'Full Value',      detail: 'End-to-end implementation and scale — we own outcomes, not just deliverables.' },
      { label: 'Rapid Prototype', detail: 'Validate with real data before committing to full investment.' },
      { label: 'Advisory Modes',  detail: 'Strategy, Training, Co-Delivery, or Program adoption — engage how it suits you.' },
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
              <div className="px-4 py-4 flex items-start gap-3 bg-gradient-to-r from-gold-500/18 to-gold-500/6 border-t-[3px] border-gold-500">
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
                      <p className="text-sm text-navy-600/65 leading-relaxed pl-3">{pt.detail}</p>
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
