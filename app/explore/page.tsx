import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ExploreTiles from './ExploreTiles';

export const metadata: Metadata = {
  title: 'Explore Hub',
  description: 'POCs, pilots, demo results, and a full use cases library from Illuminati Consulting.',
};

export default function ExplorePage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="pt-8 pb-4 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-navy-900 leading-tight">
            Use Case Library
          </h1>
          <div className="divider-gold mt-5" />
        </div>
      </section>

      {/* Use Cases — Derived Value Today + Building Capabilities */}
      <ExploreTiles />

      {/* POCs & Demos — coming soon (kept as anchor target for nav dropdown) */}
      <section id="demos" />

      {/* CTA */}
      <section className="py-10 bg-white text-center border-t border-gold-500/10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-navy-800 mb-4">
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
