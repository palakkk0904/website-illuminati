import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Leadership Speaks',
  description: 'What enterprise leaders say about working with Illuminati Consulting.',
};

const LEADERS = [
  {
    initials: 'CDO',
    name: 'Chief Digital Officer',
    designation: 'Global Insurance Group',
    sector: 'Financial Services',
    gradient: 'from-blue-600 to-indigo-700',
    quote: 'Illuminati Consulting gave us the strategic clarity we had been missing for 18 months — and then actually built it. The ROI was visible within 90 days.',
    context: 'A $2B insurance group had invested 18 months in AI planning without a single production deployment. We came in, diagnosed the root cause, and delivered a working Gen AI underwriting assistant in 8 weeks.',
    outcome: '90-day ROI',
  },
  {
    initials: 'VPA',
    name: 'VP of AI & Analytics',
    designation: 'European Investment Bank',
    sector: 'Banking & Finance',
    gradient: 'from-navy-700 to-slate-800',
    quote: 'Their audit saved us from a $2M mistake. They found critical data quality issues in our training pipeline that our internal team had missed entirely.',
    context: 'A pre-launch AI model was found to have 34% biased training data during our audit — a finding that could have triggered regulatory sanctions. We fixed the pipeline and relaunched successfully.',
    outcome: '$2M risk avoided',
  },
];

export default function LeadershipSpeaksPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="py-10 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
            Words from the Leaders We&apos;ve Served
          </h1>
          <div className="divider-gold mt-5" />
        </div>
      </section>

      {/* Leadership cards */}
      <section className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          {LEADERS.map((leader) => (
            <div
              key={leader.initials}
              className="bg-gradient-to-br from-gold-500/8 to-navy-500/5 rounded-3xl border border-gold-500/20 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 p-7 sm:p-8 flex flex-col"
            >
              {/* Header: avatar top-left + identity */}
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${leader.gradient} border-2 border-gold-500/20 flex items-center justify-center shadow-md flex-shrink-0`}>
                  <span className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white select-none">
                    {leader.initials}
                  </span>
                </div>
                <div>
                  <div className="text-navy-800 font-[family-name:var(--font-playfair)] text-lg font-bold leading-tight">
                    {leader.name}
                  </div>
                  <div className="text-navy-600/70 text-sm font-medium">
                    {leader.designation}
                  </div>
                  <span className="text-gold-600 text-xs font-semibold tracking-wide uppercase">
                    {leader.sector}
                  </span>
                </div>
              </div>

              {/* Quote */}
              <Quote className="w-7 h-7 text-gold-400/40 mb-3" />
              <blockquote className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl font-medium text-navy-800 leading-relaxed mb-6 flex-1">
                &ldquo;{leader.quote}&rdquo;
              </blockquote>

              {/* Outcome */}
              <div className="flex items-center gap-2 pt-4 border-t border-gold-500/15">
                <span className="text-[10px] font-bold tracking-widest uppercase text-gold-600/70">Outcome</span>
                <span className="text-navy-800 font-semibold text-sm">{leader.outcome}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-cream-50 border-t border-gold-500/10 text-center">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Ready to Add Your Own Story?
          </h2>
          <p className="text-navy-600/70 mb-8 max-w-md mx-auto">
            Join the growing network of enterprise leaders who have accelerated their AI journey with Illuminati Consulting.
          </p>
          <Link href="/contact" className="btn-gold px-10 py-3 rounded-full text-sm inline-flex items-center gap-2">
            Start the Conversation <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
