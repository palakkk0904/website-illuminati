import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Handshake, Globe, Zap, Shield, Cpu, Database, Cloud, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Partners & Advisors',
  description: 'Illuminati Consulting technology partners, ecosystem collaborators, and partnership programme.',
};

const TECH_CATEGORIES = [
  {
    icon: Cpu,
    title: 'Foundation Model Providers',
    desc: 'We are fluent across all major LLM families — proprietary and open-source — and recommend purely on fit, not vendor relationship.',
    tags: ['Large Language Models', 'Multimodal AI', 'Open-Source Models', 'Fine-tuned Specialists'],
  },
  {
    icon: Cloud,
    title: 'Cloud & AI Platforms',
    desc: 'Certified and experienced across hyperscaler AI platforms — deploying where your data already lives.',
    tags: ['Hyperscaler AI Suites', 'Enterprise MLOps', 'Cloud-native Pipelines', 'Edge AI Deployment'],
  },
  {
    icon: Database,
    title: 'Data & ML Platforms',
    desc: 'Modern data architecture partners powering lakehouse, vector search, and real-time feature engineering.',
    tags: ['Lakehouse Platforms', 'Vector Databases', 'ML Experiment Tracking', 'Data Orchestration'],
  },
  {
    icon: Globe,
    title: 'Open Source Ecosystem',
    desc: 'Deep contributors and practitioners in the open-source AI ecosystem — from agent frameworks to evaluation tools.',
    tags: ['Agentic Frameworks', 'RAG Libraries', 'Model Hubs', 'AI Safety Toolkits'],
  },
];

const ECOSYSTEM_CATEGORIES = [
  {
    icon: Handshake,
    title: 'System Integrators & SIs',
    desc: 'Co-delivery with global and regional SIs — we provide the AI depth, they bring enterprise delivery scale.',
  },
  {
    icon: BookOpen,
    title: 'Advisory & Consulting Firms',
    desc: 'Strategic alliances with boutique strategy and transformation firms to offer end-to-end AI-led change.',
  },
  {
    icon: Shield,
    title: 'Academic & Research Institutions',
    desc: 'Collaborative research partnerships bridging cutting-edge AI science with practical enterprise application.',
  },
  {
    icon: Globe,
    title: 'Industry Bodies & Associations',
    desc: 'Membership and advisory roles in sector-specific AI governance bodies and standards committees.',
  },
];

const PARTNER_BENEFITS = [
  {
    icon: <Globe className="w-5 h-5" />,
    title: 'Co-Sell Opportunities',
    desc: 'Access joint enterprise deals where our AI consulting expertise complements your platform or product.',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Joint Solution Development',
    desc: 'Collaborate on industry-specific AI solutions that combine our implementation expertise with your technology.',
  },
  {
    icon: <Handshake className="w-5 h-5" />,
    title: 'Referral Programme',
    desc: 'Structured referral arrangements for technology vendors, system integrators, and advisory firms.',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Thought Leadership',
    desc: 'Co-publish research, case studies, and webinars — amplifying reach for both organisations.',
  },
];

const PARTNER_TIERS = [
  
  {
    name: 'Technology Partner',
    color: 'from-blue-500/10 to-blue-600/5 border-blue-400/20',
    benefits: ['Solution co-development', 'Referral programme', 'Co-marketing activities', 'Joint webinars & content'],
    cta: 'Apply as Technology Partner',
  },
  {
    name: 'Ecosystem Partner',
    color: 'from-green-500/10 to-green-600/5 border-green-400/20',
    benefits: ['Structured referral fees', 'Deal registration portal', 'Partner portal access'],
    cta: 'Join as ecosystemPartner',
  },
];

export default function PartnersPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="py-10 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase">Ecosystem</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-900">
            Partners &amp; Advisors
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-navy-600/70 max-w-xl mx-auto text-lg">
            Vendor-agnostic by design. We partner with leading platforms, integrators, and advisory firms to deliver the best outcome for every client — not the most convenient one.
          </p>
        </div>
      </section>

      {/* Technology Partners */}
      <section className="py-10 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">Technology Partners</span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
              Our Technology Ecosystem
            </h2>
            <div className="divider-gold mt-4" />
            <p className="text-navy-600/60 mt-4 max-w-xl mx-auto text-sm">
              We work across every major AI and data platform — selecting what fits your needs, not what we are aligned to commercially.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECH_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="bg-white rounded-2xl p-6 border border-gold-500/15 shadow-sm hover:shadow-lg hover:border-gold-500/35 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 mb-4 group-hover:bg-gold-500/20 transition-colors">
                  <cat.icon size={20} />
                </div>
                <h3 className="text-base font-bold text-navy-800 mb-3">{cat.title}</h3>
                <p className="text-sm text-navy-600/65 leading-relaxed mb-4">{cat.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-gold-500/8 border border-gold-500/20 text-navy-600/70 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Partners */}
      <section className="py-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">Ecosystem Partners</span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
              Our Partner Network
            </h2>
            <div className="divider-gold mt-4" />
            <p className="text-navy-600/60 mt-4 max-w-xl mx-auto text-sm">
              Strategic collaborations with delivery partners, advisory firms, and research institutions that extend our reach and deepen our impact.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ECOSYSTEM_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="bg-white rounded-2xl p-6 border border-gold-500/15 shadow-sm hover:shadow-lg hover:border-gold-500/35 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 mb-4 group-hover:bg-gold-500/20 transition-colors">
                  <cat.icon size={20} />
                </div>
                <h3 className="text-base font-bold text-navy-800 mb-2">{cat.title}</h3>
                <p className="text-sm text-navy-600/65 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership tiers */}
      <section className="py-10 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">Become a Partner</span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
              Partnership Tiers
            </h2>
            <div className="divider-gold mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PARTNER_TIERS.map((tier) => (
              <div key={tier.name} className={`rounded-2xl p-7 bg-gradient-to-br ${tier.color} border shadow-sm hover:shadow-md transition-shadow`}>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy-800 mb-5">{tier.name}</h3>
                <ul className="space-y-2.5 mb-7">
                  {tier.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-navy-700">
                      <CheckCircle size={14} className="text-gold-500 mt-0.5 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-navy w-full flex items-center justify-center gap-1.5 py-2.5 rounded-full text-xs">
                  {tier.cta} <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why partner */}
      <section className="py-8 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
              Why Partner with Illuminati Consulting?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNER_BENEFITS.map((b) => (
              <div key={b.title} className="bg-white rounded-2xl p-6 border border-gold-500/10 hover:border-gold-500/30 hover:shadow-sm transition-all">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 mb-4">
                  {b.icon}
                </div>
                <h3 className="text-base font-bold text-navy-800 mb-2">{b.title}</h3>
                <p className="text-sm text-navy-600/70 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-cream-50 text-center border-t border-gold-500/10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <Handshake className="w-8 h-8 text-gold-500 mx-auto mb-5" />
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Ready to Build Together?
          </h2>
          <p className="text-navy-600/70 mb-8 max-w-md mx-auto">
            Whether you are a technology platform, system integrator, or advisory firm — let&apos;s explore how we can create value together.
          </p>
          <Link href="/contact" className="btn-gold px-10 py-3 rounded-full text-sm inline-flex items-center gap-2">
            Become a Partner <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
