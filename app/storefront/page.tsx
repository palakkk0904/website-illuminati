import type { Metadata } from 'next';
import { Package } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Agentic Storefront',
  description: 'Illuminati Consulting Agentic Storefront — coming soon.',
};

export default function StorefrontPage() {
  return (
    <div className="page-fade-in">
      <section className="min-h-[55vh] flex items-center justify-center bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08)_0%,transparent_60%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center mx-auto mb-8 shadow-sm">
            <Package className="w-7 h-7 text-gold-500" />
          </div>
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase">Agentic Storefront</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl font-bold text-navy-900 leading-tight">
            Coming Soon
          </h1>
          <div className="divider-gold mt-5" />
        </div>
      </section>
    </div>
  );
}
