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
  {
    initials: 'CEO',
    name: 'Group Chief Executive Officer',
    designation: 'Mid-Market Retail Chain',
    sector: 'Retail & Consumer',
    gradient: 'from-amber-600 to-yellow-700',
    quote: 'The CXO coaching programme transformed how our entire C-suite thinks about AI investment decisions. Worth every penny and more.',
    context: 'A 3,000-person retailer was struggling with AI investment governance. Our 12-week CXO coaching programme resulted in a clear AI investment framework and an approved pipeline of 6 AI initiatives.',
    outcome: 'C-suite AI fluency',
  },
];

export default function LeadershipSpeaksPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="py-10 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase">Leadership Speaks</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-navy-900 leading-tight">
            Words from the Leaders We&apos;ve Served
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-navy-600/70 max-w-xl mx-auto text-lg">
            Real outcomes, real words — from C-suite executives who have worked with us on their most strategic AI initiatives.
          </p>
        </div>
      </section>

      {/* Leadership cards */}
      <section className="py-8 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {LEADERS.map((leader) => (
            <div
              key={leader.initials}
              className="bg-white rounded-3xl border border-gold-500/15 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
            >
              <div className="grid lg:grid-cols-[280px_1fr] gap-0">

                {/* Left: avatar + identity */}
                <div className={`bg-gradient-to-br ${leader.gradient} p-8 flex flex-col items-center justify-center text-center gap-5`}>
                  {/* Avatar */}
                  <div className="w-24 h-24 rounded-2xl bg-white/15 border-2 border-white/30 flex items-center justify-center shadow-lg">
                    <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white select-none">
                      {leader.initials}
                    </span>
                  </div>

                  <div>
                    <div className="text-white font-[family-name:var(--font-playfair)] text-base font-bold leading-tight mb-1">
                      {leader.name}
                    </div>
                    <div className="text-white/70 text-xs font-medium mb-2">
                      {leader.designation}
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-white/15 border border-white/25 text-white/80">
                      {leader.sector}
                    </span>
                  </div>

                  <div className="w-full pt-4 border-t border-white/15">
                    <div className="text-white/60 text-[10px] font-bold tracking-widest uppercase mb-1">Outcome</div>
                    <div className="text-white font-semibold text-sm">{leader.outcome}</div>
                  </div>
                </div>

                {/* Right: quote + context */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <Quote className="w-8 h-8 text-gold-400/40 mb-4" />
                  <blockquote className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-medium text-navy-800 leading-relaxed mb-8">
                    &ldquo;{leader.quote}&rdquo;
                  </blockquote>
                  <div className="p-5 rounded-2xl bg-gold-500/5 border border-gold-500/15">
                    <div className="text-[10px] font-bold tracking-widest uppercase text-gold-600/70 mb-2">The Context</div>
                    <p className="text-navy-600/70 text-[15px] leading-relaxed">{leader.context}</p>
                  </div>
                </div>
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
