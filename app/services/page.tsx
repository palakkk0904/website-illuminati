import type { Metadata } from 'next';
import AIOfferingsWheel from '@/components/AIOfferingsWheel';
import EngagementModels from '@/components/EngagementModels';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Comprehensive AI consulting services: Strategy, Gen AI, Agentic AI, Audit, Training, ML & Data. From advisory to full delivery.',
};

export default function ServicesPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="pt-4 pb-0 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(201,168,76,0.07)_0%,transparent_60%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pb-4">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-navy-900 leading-tight">
            AI Services That{' '}
            <span className="gold-shimmer">Deliver Results</span>
          </h1>
          <div className="divider-gold mt-5" />
        </div>
      </section>

      {/* Offerings — circular chart */}
      <AIOfferingsWheel />

      {/* How We Engage */}
      <div id="engagement">
        <EngagementModels light />
      </div>
    </div>
  );
}
