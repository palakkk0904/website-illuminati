'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Tile = { client: string; topic: string; icon: string; tag: string; description: string };

const DERIVED_VALUE: Tile[] = [
  { client: 'Leading Integrated Logistics & Shipping Company', topic: 'AI-Powered Container Network Optimization',   icon: '🚢', tag: 'Machine Learning',                description: 'Optimized container allocation and movement across the network, improving asset utilization and operational efficiency.' },
  { client: 'Leading Quick Service Restaurant Chain',          topic: 'Intelligent Pricing & Promotion Optimization', icon: '🍔', tag: 'Machine Learning',                description: 'Identified optimal pricing and promotional strategies, enhancing revenue realization and campaign effectiveness.' },
  { client: 'Major Indian Consumer Electronics Retailer',      topic: 'Demand-Driven Order Forecasting',              icon: '📱', tag: 'Machine Learning',                description: 'Improved inventory planning through demand forecasting, reducing stock-outs and excess inventory.' },
  { client: 'Leading Indian Automotive Manufacturer',          topic: 'Dealer Performance Intelligence & Action Planning', icon: '🚗', tag: 'Machine Learning',           description: 'Developed a dealer performance framework and recommended targeted actions to improve productivity and commercial outcomes.' },
  { client: 'Leading Indian FMCG Company',                     topic: 'AI-Enabled Sales Planning & Decision Support', icon: '🧴', tag: 'Machine Learning + Generative AI', description: 'Enabled sales planning with predictive insights and AI-assisted decision support, supporting more agile commercial execution.' },
  { client: 'Leading Concrete Equipment Manufacturer',         topic: 'Agentic Contact Center Operations',            icon: '📞', tag: 'Agentic AI',                      description: 'Deployed AI agents to support service workflows and customer interactions, improving responsiveness and operational scalability.' },
  { client: 'Leading Hospitality Company',                     topic: 'Autonomous E-Commerce Operations Agent',       icon: '🛒', tag: 'Agentic AI',                      description: 'Streamlined e-commerce operations through AI-driven task execution and workflow orchestration, reducing manual effort.' },
  { client: 'Leading Private Sector Bank',                     topic: 'Next Best Action for Balance Growth',          icon: '🏦', tag: 'Machine Learning',                description: 'Delivered personalized customer action recommendations that supported account engagement and balance growth.' },
];

const CAPABILITY: Tile[] = [
  { client: 'Global Food & FMCG Leader',          topic: 'Agentic AI Center of Excellence Setup',     icon: '🏛️', tag: 'Agentic AI',                  description: 'Established governance, operating models, and capabilities required to scale agentic AI adoption across the enterprise.' },
  { client: 'Major Insurance Provider',           topic: 'AgentOps Operating Model Implementation',   icon: '🛡️', tag: 'Agentic AI',                  description: 'Implemented operational frameworks for monitoring, governance, and lifecycle management of AI agents at scale.' },
  { client: 'Leading Private Sector Bank',        topic: 'Agentic AI & Generative AI Governance Framework', icon: '⚖️', tag: 'Generative AI + Agentic AI', description: 'Delivered personalized customer action recommendations that supported account engagement and balance growth across the portfolio.' },
  { client: 'Leading Heavy Equipment Manufacturer', topic: 'Enterprise AI Strategy & Use Case Roadmap', icon: '🎯', tag: 'AI Strategy',                description: 'Defined a prioritized AI opportunity portfolio and transformation roadmap aligned with business objectives and value realization.' },
];

function TileCard({ tile }: { tile: Tile }) {
  return (
    <div className="service-card rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border border-gold-500/15 hover:border-gold-500/35 h-full">
      <div className="flex items-start justify-between gap-2">
        <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-2xl">
          <span style={{ filter: 'grayscale(1)' }}>{tile.icon}</span>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase text-right leading-snug bg-gold-500/10 border border-gold-500/20 text-gold-600">
          {tile.tag}
        </span>
      </div>

      <div>
        <p className="text-[11px] font-bold tracking-widest uppercase text-navy-500/60 mb-1">{tile.client}</p>
        <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-navy-800 leading-tight">
          {tile.topic}
        </h3>
      </div>

      <p className="text-[13px] leading-relaxed text-navy-600/70 flex-1">{tile.description}</p>
    </div>
  );
}

export default function ExploreTiles() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(DERIVED_VALUE.length / 4); // 8 / 4 = 2

  return (
    <>
      {/* Derived Value Today — 8 tiles, 4 at a time */}
      <section id="use-cases" className="pt-6 pb-10 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-gold-600">
              Derived Value Today
            </h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${page * 100}%)` }}
              >
                {Array.from({ length: pageCount }).map((_, p) => (
                  <div key={p} className="w-full flex-shrink-0 grid grid-cols-2 lg:grid-cols-4 gap-5">
                    {DERIVED_VALUE.slice(p * 4, p * 4 + 4).map((tile) => (
                      <TileCard key={tile.client + tile.topic} tile={tile} />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-5 mt-8">
              <button
                onClick={() => setPage((p) => (p - 1 + pageCount) % pageCount)}
                aria-label="Previous"
                className="w-10 h-10 rounded-full border border-gold-500/30 text-gold-600 flex items-center justify-center hover:bg-gold-500/10 hover:border-gold-500/60 transition-all"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex gap-2">
                {Array.from({ length: pageCount }).map((_, p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    aria-label={`Go to page ${p + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${p === page ? 'bg-gold-500 w-7' : 'bg-navy-200 w-2 hover:bg-gold-400'}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setPage((p) => (p + 1) % pageCount)}
                aria-label="Next"
                className="w-10 h-10 rounded-full border border-gold-500/30 text-gold-600 flex items-center justify-center hover:bg-gold-500/10 hover:border-gold-500/60 transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Building Capabilities for Tomorrow — 4 tiles */}
      <section className="py-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-gold-600">
              Building Capabilities for Tomorrow
            </h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITY.map((tile) => (
              <TileCard key={tile.client + tile.topic} tile={tile} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
