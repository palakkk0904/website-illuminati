import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import NewsletterForm from '@/components/NewsletterForm';

export const metadata: Metadata = {
  title: 'Our POV',
  description: 'Thought leadership, research, and practitioner insights on Gen AI, Agentic AI, and enterprise AI strategy from Illuminati Consulting.',
};

const FEATURED = {
  tag: 'Agentic AI',
  title: 'Why 2025 Is the Year of Agentic Enterprise AI — And What You Need to Do About It',
  excerpt: 'The shift from reactive chatbots to proactive, autonomous agents is not incremental — it is foundational. Enterprises that move now will define the competitive landscape for the next decade. Those that wait will spend years catching up. Here is our practitioner view on what is happening, why it matters, and how to position yourself ahead of it.',
  readTime: '8 min',
  date: 'May 2025',
  author: 'Illuminati Consulting',
};

const ARTICLES = [
  {
    tag: 'AI Strategy',
    title: 'The 5 AI Governance Mistakes Even Smart Companies Make',
    excerpt: 'Most enterprise AI failures trace back to governance gaps, not technology gaps. We break down the five most costly mistakes — and how to avoid them.',
    readTime: '7 min',
    date: 'April 2025',
  },
  {
    tag: 'Gen AI',
    title: 'RAG vs Fine-Tuning: A Practitioner\'s Decision Framework',
    excerpt: 'The debate rages on. We cut through the hype with a practical decision framework built on 50+ real-world Gen AI deployments.',
    readTime: '6 min',
    date: 'April 2025',
  },
  {
    tag: 'ML & Data',
    title: 'Why Your MLOps Strategy Is Already Outdated',
    excerpt: 'The emergence of foundation models and agentic AI pipelines is rendering traditional MLOps playbooks obsolete. Here is what the new paradigm looks like.',
    readTime: '9 min',
    date: 'March 2025',
  },
  {
    tag: 'AI Audit',
    title: 'How to Audit Your AI Vendor Before You Sign the Contract',
    excerpt: 'A 12-point checklist developed from reviewing over 30 enterprise AI vendor contracts — the questions your legal team is not asking.',
    readTime: '5 min',
    date: 'March 2025',
  },
  {
    tag: 'AI Training',
    title: 'The C-Suite AI Literacy Gap is a Strategic Risk',
    excerpt: 'When your board cannot evaluate an AI investment thesis, your AI programme is already in trouble. Data from 80 executive coaching sessions.',
    readTime: '6 min',
    date: 'February 2025',
  },
  {
    tag: 'Agentic AI',
    title: 'Building Trust in Autonomous AI Systems: A Framework',
    excerpt: 'Before you deploy an agentic AI system, you need an answer to a simple question: what happens when it is wrong? Most organisations do not have one.',
    readTime: '7 min',
    date: 'February 2025',
  },
  {
    tag: 'AI Strategy',
    title: 'The Fractional CAO: Why More Enterprises Are Renting AI Leadership',
    excerpt: 'Not every organisation needs (or can afford) a full-time Chief AI Officer. The fractional model is emerging as the smarter alternative.',
    readTime: '5 min',
    date: 'January 2025',
  },
  {
    tag: 'Gen AI',
    title: 'Grounding LLMs in Enterprise Knowledge: Lessons from 20 Deployments',
    excerpt: 'The gap between a great GenAI demo and a reliable enterprise system is enormous. Here are the eight lessons we keep learning over and over.',
    readTime: '8 min',
    date: 'January 2025',
  },
];

const CATEGORIES = ['All', 'AI Strategy', 'Gen AI', 'Agentic AI', 'ML & Data', 'AI Audit', 'AI Training'];

export default function POVPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="py-10 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,168,76,0.08)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">Thought Leadership</span>
            <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-white leading-tight">
              Our POV
            </h1>
            <div className="divider-gold mt-5 mb-6" style={{ margin: '20px 0' }} />
            <p className="text-white/60 text-lg leading-relaxed">
              Practitioner perspectives on AI strategy, Gen AI, Agentic AI, and enterprise transformation. No hype — just hard-won insights from the field.
            </p>
          </div>
        </div>
      </section>

      {/* Subscribe bar */}
      <div className="bg-gold-500/10 border-b border-gold-500/15">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-navy-700 text-sm font-medium">
              Get weekly AI insights direct to your inbox — no spam, unsubscribe anytime.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Featured article */}
      <section className="py-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy-800 rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-gold-400/20 text-gold-300 border border-gold-400/30">
                    Featured
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/5 text-white/60">
                    {FEATURED.tag}
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-white leading-snug mb-4">
                  {FEATURED.title}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed mb-6">{FEATURED.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-white/40 mb-6">
                  <span className="flex items-center gap-1"><Clock size={11} /> {FEATURED.readTime} read</span>
                  <span>{FEATURED.date}</span>
                  <span>{FEATURED.author}</span>
                </div>
                <Link href="/pov" className="btn-gold inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-sm self-start">
                  Read Article <ArrowRight size={14} />
                </Link>
              </div>
              <div className="bg-gradient-to-br from-navy-700 to-navy-900 p-10 flex items-center justify-center">
                <div className="text-center">
                  <BookOpen className="w-16 h-16 text-gold-400/30 mx-auto mb-4" />
                  <p className="text-white/20 text-xs italic">Article illustration placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category filter */}
      <section className="py-4 bg-white border-b border-cream-100 sticky top-16 z-30">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border border-navy-800/10 text-navy-700 hover:bg-gold-500/10 hover:border-gold-500/30 hover:text-gold-600 transition-all"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles grid */}
      <section className="py-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTICLES.map((article, i) => (
              <article key={i} className="service-card rounded-2xl p-6 flex flex-col group cursor-pointer hover:shadow-lg transition-all duration-300">
                <span className="inline-block px-3 py-1 text-xs font-bold tracking-wide uppercase rounded-full bg-gold-500/10 text-gold-600 border border-gold-500/20 mb-4 self-start">
                  {article.tag}
                </span>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy-800 mb-3 leading-snug group-hover:text-gold-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-navy-600/70 text-[15px] leading-relaxed flex-1">{article.excerpt}</p>
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-cream-100">
                  <div className="flex items-center gap-3 text-xs text-navy-400/60">
                    <span className="flex items-center gap-1"><Clock size={10} /> {article.readTime}</span>
                    <span>{article.date}</span>
                  </div>
                  <Link href="/pov" className="text-xs font-semibold text-gold-600 hover:text-gold-500 flex items-center gap-1">
                    Read <ArrowRight size={11} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
