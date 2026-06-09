import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Download, Filter } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Use Cases',
  description: 'Real-world AI use cases and problem-solution stories across industries — filterable by sector and AI capability.',
};

const USE_CASES = [
  {
    id: 'uc1',
    industry: 'Financial Services',
    capability: 'Agentic AI',
    problem: 'Manual loan underwriting taking 5 days with high error rates',
    solution: 'Multi-agent orchestration system automating document review, risk scoring, and compliance checks',
    outcome: '60% time reduction, 35% error reduction',
    icon: '🏦',
  },
  {
    id: 'uc2',
    industry: 'Healthcare',
    capability: 'Gen AI',
    problem: 'Clinicians spending 4+ hours daily on documentation',
    solution: 'AI-assisted clinical note generation with specialty-specific templates and review workflows',
    outcome: '80% documentation time saved, improved accuracy',
    icon: '🏥',
  },
  {
    id: 'uc3',
    industry: 'Retail',
    capability: 'ML & Data',
    problem: 'Poor demand forecasting causing stockouts and overstock',
    solution: 'Ensemble ML model integrating 200+ demand signals with automated replenishment triggers',
    outcome: '$4M inventory savings, 35% forecast error reduction',
    icon: '🛍️',
  },
  {
    id: 'uc4',
    industry: 'Manufacturing',
    capability: 'ML & Data',
    problem: 'Unplanned equipment downtime costing $500K per incident',
    solution: 'IoT sensor-fed predictive maintenance model with 72-hour advance failure prediction',
    outcome: '70% unplanned downtime reduction',
    icon: '🏭',
  },
  {
    id: 'uc5',
    industry: 'Telecom',
    capability: 'ML & Data',
    problem: '18% monthly churn rate across 3M customer base',
    solution: 'Real-time propensity-to-churn scoring with next-best-action recommendation engine',
    outcome: '18% churn reduction within 6 months',
    icon: '📡',
  },
  {
    id: 'uc6',
    industry: 'Professional Services',
    capability: 'Gen AI',
    problem: 'Inconsistent responses to compliance queries across 50,000 policy documents',
    solution: 'Enterprise knowledge copilot with RAG architecture and citation tracking',
    outcome: '3x faster resolution, 95% citation accuracy',
    icon: '⚖️',
  },
  {
    id: 'uc7',
    industry: 'Insurance',
    capability: 'Agentic AI',
    problem: 'Claims processing averaging 14 days with 20% manual review rate',
    solution: 'Agentic claims pipeline: intake, classification, investigation, adjudication, and payment',
    outcome: '14-day cycle → 2-day cycle, $8M annual savings',
    icon: '🛡️',
  },
  {
    id: 'uc8',
    industry: 'E-Commerce',
    capability: 'Gen AI',
    problem: 'Generic email campaigns driving <1% click-through rate',
    solution: 'AI personalisation engine generating individualised content for 8M subscribers in real-time',
    outcome: '340% ROI increase, 62% CTR improvement',
    icon: '🛒',
  },
  {
    id: 'uc9',
    industry: 'Energy',
    capability: 'ML & Data',
    problem: 'Manual inspection of 10,000 km pipeline infrastructure',
    solution: 'Computer vision + anomaly detection on drone imagery for automated defect identification',
    outcome: '90% inspection coverage increase, 60% cost reduction',
    icon: '⚡',
  },
  {
    id: 'uc10',
    industry: 'HR & Talent',
    capability: 'Gen AI',
    problem: 'Talent acquisition team overwhelmed with 5,000+ applications per role',
    solution: 'AI screening and shortlisting pipeline with structured assessment and bias monitoring',
    outcome: '75% time-to-shortlist reduction, diversity metrics improved',
    icon: '👥',
  },
  {
    id: 'uc11',
    industry: 'Supply Chain',
    capability: 'Agentic AI',
    problem: 'Supply disruptions causing 10%+ SLA breach rate',
    solution: 'Supply chain monitoring agent with autonomous rerouting recommendations and supplier alerts',
    outcome: 'SLA breach reduced from 10% to 2.5%',
    icon: '🚢',
  },
  {
    id: 'uc12',
    industry: 'Media',
    capability: 'Gen AI',
    problem: 'Content production bottleneck blocking revenue growth',
    solution: 'AI-augmented content workflow: research, drafting, SEO optimisation, and localisation',
    outcome: '4x content output with same headcount',
    icon: '📺',
  },
];

const INDUSTRIES = ['All', 'Financial Services', 'Healthcare', 'Retail', 'Manufacturing', 'Telecom', 'Insurance', 'E-Commerce', 'Energy', 'Professional Services'];
const CAPABILITIES = ['All', 'Gen AI', 'Agentic AI', 'ML & Data', 'AI Strategy'];

export default function UseCasesPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="py-10 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06)_0%,transparent_70%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-gold-400 text-sm font-bold tracking-[0.25em] uppercase">Real-World AI</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-white leading-tight">
            Use Cases Library
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Problem → Solution → Outcome. Explore how we have deployed AI across industries to create measurable business impact.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="py-6 bg-white border-b border-cream-100 sticky top-16 z-30">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 items-center">
            <Filter size={14} className="text-navy-400 flex-shrink-0" />
            <span className="text-xs font-bold text-navy-400 uppercase tracking-widest mr-2">Filter:</span>
            {INDUSTRIES.slice(0, 6).map((ind) => (
              <button
                key={ind}
                className="px-3 py-1 rounded-full text-xs font-medium border border-navy-800/10 text-navy-700 hover:bg-gold-500/10 hover:border-gold-500/30 hover:text-gold-600 transition-all"
              >
                {ind}
              </button>
            ))}
            <Link href="/contact" className="ml-auto text-xs text-gold-600 font-semibold flex items-center gap-1 hover:text-gold-500">
              Need a custom use case? <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* Use cases grid */}
      <section className="py-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc) => (
              <article key={uc.id} className="service-card rounded-2xl p-6 flex flex-col hover:shadow-lg transition-all duration-300 group">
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
                    <p className="text-[10px] font-bold tracking-widest uppercase text-blue-500/80 mb-1">Solution</p>
                    <p className="text-[15px] text-navy-600/80">{uc.solution}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-gold-500/8 border border-gold-500/20">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-gold-600/70 mb-1">Outcome</p>
                    <p className="text-sm font-semibold text-gold-700">{uc.outcome}</p>
                  </div>
                </div>

                <button className="mt-5 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gold-500/20 hover:bg-gold-500/5 hover:border-gold-500/40 text-xs font-semibold text-gold-600 transition-all opacity-0 group-hover:opacity-100">
                  <Download size={12} /> Download Case Study
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-navy-900 text-center">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-white mb-3">
            Don&apos;t see your industry or use case?
          </h2>
          <p className="text-white/50 mb-8 max-w-md mx-auto">
            We work across all industries. Tell us your problem and we will show you how AI can solve it.
          </p>
          <Link href="/contact" className="btn-gold px-10 py-3 rounded-full text-sm inline-flex items-center gap-2">
            Discuss Your Use Case <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
