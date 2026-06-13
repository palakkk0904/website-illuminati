'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Tile = { client: string; topic: string; icon: string; tag: string; description: string; outcome: string };

const DERIVED_VALUE: Tile[] = [
  { client: 'Global Logistics Enterprise',   topic: 'Optimisation',                        icon: '🚢', tag: 'ML · Optimisation',    description: 'Route and load optimisation across the logistics network to cut idle miles and turnaround time.', outcome: '18% lower operating cost' },
  { client: 'Leading Retail Chain',          topic: 'Pricing & Promo',                     icon: '🏷️', tag: 'ML & Analytics',       description: 'Dynamic price and promotion engine balancing margin and volume across SKUs and regions.',        outcome: '12% margin uplift' },
  { client: 'Consumer Electronics Retailer', topic: 'Forecasting',                         icon: '📈', tag: 'ML · Forecasting',     description: 'Demand forecasting blending seasonality, footfall, and macro signals for sharper planning.',      outcome: '30% lower forecast error' },
  { client: 'Leading Auto Manufacturer',     topic: 'Dealer Performance Planning',         icon: '🏍️', tag: 'ML & Analytics',       description: 'Dealer scorecards and target-setting models to lift under-performing outlets.',                   outcome: '15% dealer throughput gain' },
  { client: 'Global FMCG Brand',             topic: 'Sales Planning',                      icon: '🍪', tag: 'ML & Analytics',       description: 'Bottom-up sales planning with territory-level signals and automated rollups.',                    outcome: '25% faster planning cycle' },
  { client: 'Industrial Equipment Leader',   topic: 'Call Center',                         icon: '📞', tag: 'Gen AI · Voice',       description: 'Gen AI voice assistant handling routine queries and summarising calls for agents.',              outcome: '40% deflection rate' },
  { client: 'E-Commerce Retailer',           topic: 'E-Commerce Agent',                    icon: '🛒', tag: 'Agentic AI',           description: 'Autonomous shopping agent guiding discovery, comparison, and checkout end to end.',               outcome: '2.3x conversion lift' },
  { client: 'Leading Private Bank',          topic: 'Next Best Action (Balance Build-Up)', icon: '🏦', tag: 'ML · Recommendation',  description: 'Propensity-driven next-best-action engine nudging customers toward balance build-up.',            outcome: '20% balance growth' },
];

const CAPABILITY: Tile[] = [
  { client: 'Global FMCG Leader',          topic: 'Agentic CoE Setup',                  icon: '🥣', tag: 'Agentic AI',     description: 'Stood up an Agentic AI Centre of Excellence — operating model, tooling, and talent.',     outcome: 'CoE live in 8 weeks' },
  { client: 'Enterprise Technology Firm',  topic: 'AgentOps Setup',                     icon: '🦢', tag: 'AgentOps',       description: 'End-to-end AgentOps stack for deploying, monitoring, and governing AI agents at scale.',  outcome: 'Full agent observability' },
  { client: 'Leading Private Bank',        topic: 'Agentic & GenAI Governance Design',  icon: '🏦', tag: 'AI Governance',  description: 'Governance framework for safe, compliant rollout of agentic and Gen AI systems.',         outcome: 'Audit-ready by design' },
  { client: 'Industrial Equipment Leader', topic: 'AI Strategy',                        icon: '🎯', tag: 'AI Strategy',    description: 'Enterprise AI strategy and roadmap prioritising high-value, feasible use cases.',         outcome: '3-year AI roadmap' },
];

function TileCard({ tile }: { tile: Tile }) {
  return (
    <div className="service-card rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border border-gold-500/15 hover:border-gold-500/35 h-full">
      <div className="flex items-center justify-between">
        <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-2xl">
          <span style={{ filter: 'grayscale(1)' }}>{tile.icon}</span>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-gold-500/10 border border-gold-500/20 text-gold-600">
          {tile.tag}
        </span>
      </div>

      <div>
        <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-navy-800 leading-tight">
          {tile.client}
        </h3>
        <p className="text-sm font-semibold text-navy-600/75 mt-0.5">{tile.topic}</p>
      </div>

      <p className="text-[13px] leading-relaxed text-navy-600/70 flex-1">{tile.description}</p>

      <div className="p-3 rounded-xl border border-gold-500/20 bg-gold-500/[0.06]">
        <p className="text-[10px] font-bold tracking-widest uppercase text-gold-600/70 mb-0.5">Outcome</p>
        <p className="text-sm font-semibold text-gold-700">{tile.outcome}</p>
      </div>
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
