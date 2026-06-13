import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Handshake } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Partners & Advisors',
  description: 'Illuminati Consulting partners and advisors — coming soon.',
};

export default function PartnersPage() {
  return (
    <div className="page-fade-in">
      <section className="min-h-[70vh] flex items-center justify-center bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.08)_0%,transparent_65%)]" />
        <div className="max-w-screen-md mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Handshake className="w-10 h-10 text-gold-500 mx-auto mb-6" />
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-navy-900">
            Partners &amp; Advisors
          </h1>
          <div className="divider-gold mt-6 mb-8" />
          <p className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl italic text-gold-600 mb-5">
            Coming Soon
          </p>
          <p className="text-navy-600/70 max-w-lg mx-auto text-base leading-relaxed mb-10">
            We&apos;re building our partner and advisor network. Check back shortly — or reach out if you&apos;d like to explore working together.
          </p>
          <Link href="/contact" className="btn-navy px-10 py-3 rounded-full text-sm inline-flex items-center gap-2">
            Get in Touch <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
