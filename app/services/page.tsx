import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import AIOfferingsWheel from '@/components/AIOfferingsWheel';
import EngagementModels from '@/components/EngagementModels';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Comprehensive AI consulting services: Strategy, Gen AI, Agentic AI, Audit, Training, ML & Data. From advisory to full delivery.',
};

const BAR_ITEMS = [
  'Nimble Team',
  'Results-First Models',
  'Enterprise-Ready Delivery',
  'Vendor-Agnostic Approach',
  'Fast Time-to-Value',
  'Measurable ROI',
  
];

export default function ServicesPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="pt-12 pb-0 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(201,168,76,0.07)_0%,transparent_60%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pb-8">
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase"></span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-navy-900 leading-tight">
            AI Services That{' '}
            <span className="gold-shimmer">Deliver Results</span>
          </h1>
          <div className="divider-gold mt-5" />
        </div>

        {/* Value bar — flush below title */}
        <div id="value" className="bg-gold-500">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
              {BAR_ITEMS.map((v) => (
                <span key={v} className="flex items-center gap-1.5 text-navy-900 text-sm font-semibold">
                  <CheckCircle size={12} className="text-navy-800" /> {v}
                </span>
              ))}
            </div>
          </div>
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
