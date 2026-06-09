import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Package, Cpu, Zap, Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Storefront',
  description: 'Illuminati Consulting AI Storefront — pre-built POC kits, API-ready prototypes, and domain-tuned agents. Coming soon.',
};

const COMING_ITEMS = [
  { icon: Package, label: 'Pre-built POC Kits', desc: 'Industry-specific AI proof-of-concepts ready to deploy in days, not months.' },
  { icon: Cpu,     label: 'Domain-tuned Agents', desc: 'Agentic AI systems pre-configured for finance, retail, healthcare, and more.' },
  { icon: Zap,     label: 'API-ready Prototypes', desc: 'Plug-and-play AI components with documented APIs and integration guides.' },
  { icon: Layers,  label: 'Rapid Deploy Playbooks', desc: 'Step-by-step deployment frameworks with governance and monitoring built in.' },
];

export default function StorefrontPage() {
  return (
    <div className="page-fade-in">
      <section className="min-h-[40vh] flex items-center justify-center bg-cream-50 relative overflow-hidden pt-8 pb-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08)_0%,transparent_60%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center mx-auto mb-8 shadow-sm">
            <Package className="w-7 h-7 text-gold-500" />
          </div>
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase">AI Storefront</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl font-bold text-navy-900 leading-tight">
            Coming Soon
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-navy-600/70 text-lg leading-relaxed max-w-xl mx-auto mb-12">
            Our AI Storefront is under construction. Pre-built POC kits, domain-tuned agents, and API-ready prototypes — launching shortly.
          </p>
          <Link href="/contact" className="btn-gold px-10 py-3 rounded-full text-sm inline-flex items-center gap-2">
            Get Early Access <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">What&apos;s Coming</span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
              What the Storefront Will Offer
            </h2>
            <div className="divider-gold mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMING_ITEMS.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-7 border border-gold-500/15 hover:border-gold-500/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 mb-5 group-hover:bg-gold-500/20 transition-colors">
                  <item.icon size={22} />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-base font-bold text-navy-800 mb-3">
                  {item.label}
                </h3>
                <p className="text-navy-600/70 text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
