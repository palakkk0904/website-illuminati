'use client';

import { useState } from 'react';
import Link from 'next/link';
import WhySuited from '@/components/WhySuited';
import { ArrowRight, Target, Globe, BookOpen, ChevronRight } from 'lucide-react';

function SectionHeader({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="text-center mb-10">
      <span className="text-sm font-bold tracking-[0.25em] uppercase text-gold-500">{tag}</span>
      <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
        {title}
      </h2>
      <div className="divider-gold mt-4" />
    </div>
  );
}

function WhoWeAre() {
  return (
    <section id="who-we-are" className="py-10 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Who We Are" title="Intelligence Engineered. Precision Delivered." />

        {/* Intro copy */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <p className="text-navy-600/80 leading-relaxed text-lg mb-4">
            Illuminati Consulting is an AI-first advisory firm helping enterprises unlock measurable value
            through Generative AI, Agentic AI, and Machine Learning — from strategy to production.
          </p>
          <p className="text-navy-600/70 leading-relaxed text-base">
            
          </p>
        </div>

        {/* Stats (left) + Vision & Mission (right) */}
        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-5">
            {[
              { value: '21+', label: 'Years AI Expertise' },
              { value: '20+', label: 'Enterprise Clients' },
              { value: '50+', label: 'AI Use Cases Delivered' },
              { value: '3×',  label: 'Avg ROI on AI Investments' },
            ].map(s => (
              <div key={s.label} className="service-card rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="font-[family-name:var(--font-playfair)] text-4xl font-bold gold-shimmer stat-number mb-2">
                  {s.value}
                </div>
                <div className="text-navy-600/60 text-base">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Vision & Mission compact cards */}
          <div className="grid grid-cols-2 gap-5 items-stretch">
            <div className="service-card rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 flex-shrink-0">
                  <Globe size={18} />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy-800">Vision</h3>
              </div>
              <p className="text-navy-600/70 leading-relaxed text-[15px]">
                To be the most trusted AI partner for enterprises navigating the intelligence revolution — enabling every organisation to harness AI with confidence, speed, and integrity.
              </p>
            </div>

            <div className="service-card rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 flex-shrink-0">
                  <Target size={18} />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy-800">Mission</h3>
              </div>
              <p className="text-navy-600/70 leading-relaxed text-[15px]">
                To decode the AI landscape, engineer precision solutions that create measurable business outcomes, and build the organisational capability to sustain that advantage — from first prototype to full-scale production.
              </p>
            </div>
          </div>
        </div>

        {/* CTA button */}
        <div className="text-center mt-12">
          <Link href="#meet-our-team" className="btn-navy inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm">
            Meet Our Team <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const TEAM = [
  {
    initials: 'MS',
    name: 'Moumita Sarker',
    title: 'Founder & CEO',
    bio: [
      '21 years of AI leadership — from founding HDFC Bank\'s Analytics function to heading the Agentic AI CoE at Deloitte South Asia.',
      'Led Deloitte India\'s AI practice; co-founded Cartesian Consulting; held AI strategy roles at J.P. Morgan.',
      'Deep sector expertise across QSR, CPG, FMCG, BFSI, Retail, Hospitality, Auto, and Telecom.',
    ],
    gradient: 'from-blue-500/15 to-indigo-500/8',
    border: 'border-blue-400/20',
    avatarBg: 'from-blue-600 to-indigo-700',
  },
  {
    initials: 'KA',
    name: 'Kaushik Agate',
    title: 'Business Lead',
    bio: [
      '10+ years across Data & Analytics — spanning the full AI lifecycle from problem framing to production deployment.',
      'Specialises in AI Solution Design: translating complex business problems into robust, scalable AI architectures.',
      'Sector experience across QSR, Auto, Retail, Hospitality, and Pharma.',
    ],
    gradient: 'from-teal-500/15 to-emerald-500/8',
    border: 'border-teal-400/20',
    avatarBg: 'from-teal-600 to-emerald-700',
  },
  {
    initials: 'BA',
    name: 'Business Analyst & Developer',
    title: 'Tech & Delivery',
    bio: [
      'Full-stack AI delivery — bridging business analysis, solution design, and technical implementation.',
      'Experienced across enterprise AI deployments, rapid prototyping, and production engineering.',
      'Hands-on across cloud platforms, ML pipelines, and Agentic AI architectures.',
    ],
    gradient: 'from-amber-500/15 to-yellow-500/8',
    border: 'border-amber-400/20',
    avatarBg: 'from-amber-500 to-yellow-600',
  },
];

function MeetOurTeam() {
  const [current, setCurrent] = useState(0);
  const n = TEAM.length;

  const visibleIdx = [current, (current + 1) % n];

  return (
    <section id="meet-our-team" className="py-10 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Our People" title="Meet Our Team" />

        <div key={current} className="page-fade-in">
          <div className="grid md:grid-cols-2 gap-8">
            {visibleIdx.map((idx) => {
              const member = TEAM[idx];
              return (
                <div
                  key={member.initials}
                  className={`service-card rounded-3xl p-8 bg-gradient-to-br ${member.gradient} border ${member.border} shadow-sm hover:shadow-lg transition-all duration-300`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.avatarBg} border-2 border-gold-500/30 flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white select-none">
                        {member.initials}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy-800">
                        {member.name}
                      </h3>
                      <p className="text-gold-600 text-sm font-semibold mt-0.5">{member.title}</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {member.bio.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-[15px] text-navy-700/80">
                        <span className="text-gold-500 mt-0.5 flex-shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-5 mt-10">
          <div className="flex gap-2">
            {TEAM.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-gold-500 w-7' : 'bg-navy-200 w-2 hover:bg-gold-400'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrent(c => (c + 1) % n)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gold-500/30 text-gold-600 hover:bg-gold-500/10 hover:border-gold-500/60 transition-all duration-200 text-sm font-semibold"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

function TechToolkits() {
  const tech = [
    {
      cat: 'Foundation Models',
      emoji: '🧠',
      items: ['OpenAI GPT-4o', 'Claude 3.5', 'Gemini 1.5', 'Llama 3', 'Mistral'],
    },
    {
      cat: 'Agentic Frameworks',
      emoji: '🤖',
      items: ['LangGraph', 'LangChain', 'CrewAI', 'LlamaIndex Agents', 'n8n'],
    },
    {
      cat: 'RAG & Knowledge',
      emoji: '🔍',
      items: ['Pinecone', 'pgvector', 'Chroma'],
    },
    {
      cat: 'ML & Data',
      emoji: '📊',
      items: ['PyTorch', 'scikit-learn', 'Databricks'],
    },
    {
      cat: 'Cloud & Infrastructure',
      emoji: '☁️',
      items: ['Azure AI', 'MLflow'],
    },
    {
      cat: 'Agentic Storefront',
      emoji: '⚡',
      items: ['Pre-built POC Kits', 'API-ready Prototypes', 'Domain-tuned Agents'],
    },
  ];

  return (
    <section id="tech" className="py-10 bg-cream-50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Tech & Toolkits" title="The Stack We Build With" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tech.map(t => (
            <div
              key={t.cat}
              className="bg-white rounded-2xl p-6 border border-gold-500/15 shadow-sm hover:shadow-lg hover:border-gold-500/40 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-xl group-hover:bg-gold-500/20 transition-colors">
                  {t.emoji}
                </div>
                <h3 className="text-base font-bold text-navy-800 tracking-wide">{t.cat}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {t.items.map(item => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-navy-800/5 text-navy-700 border border-navy-200/60 hover:border-gold-500/40 hover:bg-gold-500/5 hover:text-navy-900 transition-all duration-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-8 bg-cream-50 border-t border-gold-500/10">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <BookOpen className="w-8 h-8 text-gold-500 mx-auto mb-6" />
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
          Ready to Turn AI Ambition into{' '}
          <span className="gold-shimmer">Measurable Value?</span>
        </h2>
        <p className="text-navy-600/70 max-w-lg mx-auto mb-8 text-base leading-relaxed">
          Whether you are just starting your AI journey or scaling an existing programme, we have a model that fits.
        </p>
        <Link href="/services" className="btn-navy px-10 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2">
          Explore Services <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="page-fade-in">
      <WhoWeAre />
      <div id="why-us">
        <WhySuited />
      </div>
      <MeetOurTeam />
      <TechToolkits />
      <CTABanner />
    </div>
  );
}
