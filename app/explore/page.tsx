import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Explore Hub',
  description: 'POCs, pilots, demo results, and a full use cases library from Illuminati Consulting.',
};

const POC_DEMOS = [
  {
    title: 'Intelligent Document Processing Agent',
    category: 'Agentic AI · Finance',
    description: 'An end-to-end agentic pipeline that ingests, classifies, extracts, and routes financial documents with 94% accuracy — replacing a 12-person manual process.',
    outcome: '80% cost reduction in document processing',
    status: 'Live Demo Available',
    icon: '📄',
  },
  {
    title: 'Enterprise Knowledge Copilot',
    category: 'Gen AI · Professional Services',
    description: 'RAG-based AI assistant grounded in 50,000+ proprietary documents — delivering consistent, cited answers to complex compliance and policy questions.',
    outcome: '3x faster employee query resolution',
    status: 'POC Results Available',
    icon: '🤖',
  },
  {
    title: 'Demand Forecasting at Scale',
    category: 'ML · Retail & CPG',
    description: 'Ensemble ML model integrating 200+ demand signals — reducing forecast error by 35% and inventory carrying costs by $4M annually.',
    outcome: '$4M annual inventory savings',
    status: 'Case Study Available',
    icon: '📊',
  },
  {
    title: 'AI-Powered Customer Retention',
    category: 'ML · Telecom',
    description: 'Propensity-to-churn model with real-time next-best-action recommendations — deployed across 3 million customer base.',
    outcome: '18% reduction in monthly churn rate',
    status: 'Case Study Available',
    icon: '📱',
  },
];

const USE_CASES = [
  { id: 'uc1',  industry: 'Financial Services',  capability: 'Agentic AI',  problem: 'Manual loan underwriting taking 5 days with high error rates',                     solution: 'Multi-agent orchestration system automating document review, risk scoring, and compliance checks',         outcome: '60% time reduction, 35% error reduction',          icon: '🏦' },
  { id: 'uc2',  industry: 'Healthcare',           capability: 'Gen AI',      problem: 'Clinicians spending 4+ hours daily on documentation',                              solution: 'AI-assisted clinical note generation with specialty-specific templates and review workflows',              outcome: '80% documentation time saved, improved accuracy',  icon: '🏥' },
  { id: 'uc3',  industry: 'Retail',               capability: 'ML & Data',   problem: 'Poor demand forecasting causing stockouts and overstock',                          solution: 'Ensemble ML model integrating 200+ demand signals with automated replenishment triggers',                 outcome: '$4M inventory savings, 35% forecast error reduction', icon: '🛍️' },
  { id: 'uc4',  industry: 'Manufacturing',        capability: 'ML & Data',   problem: 'Unplanned equipment downtime costing $500K per incident',                         solution: 'IoT sensor-fed predictive maintenance model with 72-hour advance failure prediction',                     outcome: '70% unplanned downtime reduction',                 icon: '🏭' },
  { id: 'uc5',  industry: 'Telecom',              capability: 'ML & Data',   problem: '18% monthly churn rate across 3M customer base',                                  solution: 'Real-time propensity-to-churn scoring with next-best-action recommendation engine',                       outcome: '18% churn reduction within 6 months',             icon: '📡' },
  { id: 'uc6',  industry: 'Professional Services',capability: 'Gen AI',      problem: 'Inconsistent responses to compliance queries across 50,000 policy documents',     solution: 'Enterprise knowledge copilot with RAG architecture and citation tracking',                                outcome: '3x faster resolution, 95% citation accuracy',      icon: '⚖️' },
  { id: 'uc7',  industry: 'Insurance',            capability: 'Agentic AI',  problem: 'Claims processing averaging 14 days with 20% manual review rate',                 solution: 'Agentic claims pipeline: intake, classification, investigation, adjudication, and payment',              outcome: '14-day cycle → 2-day cycle, $8M annual savings',   icon: '🛡️' },
  { id: 'uc8',  industry: 'E-Commerce',           capability: 'Gen AI',      problem: 'Generic email campaigns driving <1% click-through rate',                          solution: 'AI personalisation engine generating individualised content for 8M subscribers in real-time',             outcome: '340% ROI increase, 62% CTR improvement',           icon: '🛒' },
  { id: 'uc9',  industry: 'Energy',               capability: 'ML & Data',   problem: 'Manual inspection of 10,000 km pipeline infrastructure',                          solution: 'Computer vision + anomaly detection on drone imagery for automated defect identification',                outcome: '90% inspection coverage increase, 60% cost reduction', icon: '⚡' },
  { id: 'uc10', industry: 'HR & Talent',          capability: 'Gen AI',      problem: 'Talent acquisition team overwhelmed with 5,000+ applications per role',           solution: 'AI screening and shortlisting pipeline with structured assessment and bias monitoring',                   outcome: '75% time-to-shortlist reduction, diversity metrics improved', icon: '👥' },
  { id: 'uc11', industry: 'Supply Chain',         capability: 'Agentic AI',  problem: 'Supply disruptions causing 10%+ SLA breach rate',                                 solution: 'Supply chain monitoring agent with autonomous rerouting recommendations and supplier alerts',             outcome: 'SLA breach reduced from 10% to 2.5%',              icon: '🚢' },
  { id: 'uc12', industry: 'Media',                capability: 'Gen AI',      problem: 'Content production bottleneck blocking revenue growth',                            solution: 'AI-augmented content workflow: research, drafting, SEO optimisation, and localisation',                  outcome: '4x content output with same headcount',            icon: '📺' },
];

export default function ExplorePage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="py-10 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase">Explore Hub</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
            See AI in Action
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-navy-600/70 max-w-2xl mx-auto text-lg leading-relaxed">
            POCs, pilot results, demo recordings, and a full use cases library — proof that our approach works, not just on paper.
          </p>
        </div>
      </section>

      {/* Use Cases Library */}
      <section id="use-cases" className="py-10 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">Real-World AI</span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">Use Cases Library</h2>
            <div className="divider-gold mt-4" />
            <p className="text-navy-600/70 mt-4 max-w-xl mx-auto text-sm">
              Problem → Solution → Outcome. How we have deployed AI across industries to create measurable business impact.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc) => (
              <article key={uc.id} className="service-card rounded-2xl p-6 flex flex-col hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{uc.icon}</span>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-navy-800/5 text-navy-600">
                      {uc.industry}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-gold-500/10 text-gold-600">
                      {uc.capability}
                    </span>
                  </div>
                </div>
                <div className="space-y-3 flex-1">
                  <div>
                    <p className="text-[10px] font-bold tracking-widest uppercase text-red-400/80 mb-1">Problem</p>
                    <p className="text-[15px] text-navy-700">{uc.problem}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest uppercase text-navy-400/60 mb-1">Solution</p>
                    <p className="text-[15px] text-navy-600/80">{uc.solution}</p>
                  </div>
                  <div className="p-3 rounded-xl border border-gold-500/20" style={{ background: 'rgba(201,168,76,0.06)' }}>
                    <p className="text-[10px] font-bold tracking-widest uppercase text-gold-600/70 mb-1">Outcome</p>
                    <p className="text-sm font-semibold text-gold-700">{uc.outcome}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* POCs & Demos */}
      <section id="demos" className="py-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">Proof Points</span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">POCs & Pilot Results</h2>
            <div className="divider-gold mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {POC_DEMOS.map((poc) => (
              <div key={poc.title} className="service-card rounded-2xl p-7 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">{poc.icon}</div>
                  <div className="flex-1">
                    <span className="text-xs font-bold tracking-wide uppercase text-gold-500">{poc.category}</span>
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy-800 mt-1 mb-2">{poc.title}</h3>
                    <p className="text-navy-600/70 text-[15px] leading-relaxed mb-4">{poc.description}</p>
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-gold-500/8 border border-gold-500/20 mb-4">
                      <TrendingUp size={14} className="text-gold-500 flex-shrink-0" />
                      <span className="text-base font-semibold text-gold-700">{poc.outcome}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700 bg-gold-500/10 border border-gold-500/25 rounded-full px-3 py-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500" /> {poc.status}
                      </span>
                      <Link href="/contact" className="flex items-center gap-1 text-xs font-semibold text-gold-600 hover:text-gold-500">
                        Request Demo <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-white text-center border-t border-gold-500/10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Ready to create your own success story?
          </h2>
          <Link href="/contact" className="btn-gold px-10 py-3 rounded-full text-sm inline-flex items-center gap-2">
            Talk to Our Team <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
