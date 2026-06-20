'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import WhySuited from '@/components/WhySuited';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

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
  const principles = ['Value First', 'Lean by Design', 'Tailored to your Reality', 'Future-Proof', 'AI-Native'];

  // three intro lines, revealed one after another with a 0.8s gap.
  // `hl: true` segments are highlighted (gold + bold); the rest is bold navy.
  const lines: { t: string; hl?: boolean }[][] = [
    [
      { t: 'We want to be your ' },
      { t: '‘trusted’ AI partner', hl: true },
    ],
    [
      { t: 'We aim to ' },
      { t: 'unlock value faster', hl: true },
      { t: ' with AI that ' },
      { t: 'fits, scales, and lasts', hl: true },
    ],
    [
      { t: 'Combining ' },
      { t: 'business context', hl: true },
      { t: ', ' },
      { t: 'AI innovation', hl: true },
      { t: ', and ' },
      { t: 'pragmatic execution', hl: true },
      { t: ' to deliver ' },
      { t: 'value today', hl: true },
      { t: ' while building ' },
      { t: 'capabilities for tomorrow', hl: true },
    ],
  ];

  return (
    <section id="who-we-are" className="py-10 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-5 lg:px-7">
        <div className="text-center mb-10">
          <span className="text-sm font-bold tracking-[0.25em] uppercase text-gold-500">Who We Are</span>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-xl sm:text-2xl lg:text-3xl font-bold text-navy-800 leading-relaxed lg:whitespace-nowrap">
            {principles.map((p, i) => (
              <span key={p} className="inline-block">
                {p}.{i < principles.length - 1 && <>&nbsp;&nbsp;</>}
              </span>
            ))}
          </h2>
          <div className="divider-gold mt-4 !w-72" />
        </div>

        {/* Intro copy — each line fades/rises in turn, 0.8s apart */}
        <div className="text-center max-w-5xl mx-auto mb-8 space-y-2">
          {lines.map((segs, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.8 }}
              className={`text-navy-700 font-semibold leading-relaxed text-lg ${i === 2 ? 'lg:whitespace-nowrap' : ''}`}
            >
              {segs.map((s, j) =>
                s.hl ? (
                  <span key={j} className="font-bold text-gold-600">{s.t}</span>
                ) : (
                  <span key={j}>{s.t}</span>
                ),
              )}
            </motion.p>
          ))}
        </div>

        {/* Stats — four across, with a warm gold glow */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { value: '21+', label: 'Years AI Experience' },
            { value: '15+', label: 'Large scale AI programs' },
            { value: '50+', label: 'Specific Problem Solving' },
            { value: '9+',  label: 'Sectors' },
          ].map(s => (
            <div
              key={s.label}
              className="service-card rounded-2xl p-6 text-center border-2 border-gold-500/60 bg-gradient-to-br from-gold-500/12 to-transparent ring-1 ring-gold-400/30 shadow-[0_0_22px_rgba(201,168,76,0.35),inset_0_0_14px_rgba(201,168,76,0.18)] hover:border-gold-400 hover:shadow-[0_0_40px_rgba(201,168,76,0.55),inset_0_0_18px_rgba(201,168,76,0.28)] transition-all duration-300"
            >
              <div className="font-[family-name:var(--font-playfair)] text-4xl font-bold gold-shimmer stat-number mb-2">
                {s.value}
              </div>
              <div className="text-navy-600/70 text-base font-semibold">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type TeamMember = {
  initials: string;
  photo: string;
  name: string;
  title: string;
  bio: string[];
  gradient: string;
  border: string;
  avatarBg: string;
  imgClass?: string;
};

const TEAM: TeamMember[] = [
  {
    initials: 'MS',
    photo: '/moumita.png',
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
    photo: '/kaushik.png',
    name: 'Kaushik Agate',
    title: 'Business Head',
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
    initials: 'AM',
    photo: '/ayesha.png',
    name: 'Ayesha Modak',
    title: 'Business Analyst',
    imgClass: 'object-top scale-110 -translate-y-1',
    bio: [
      'Draws on a multidisciplinary background spanning marketing, customer engagement, and business analysis',
      'Brings a balanced perspective that combines creative thinking with structured problem-solving',
      'Applies a practical lens to how strategy is translated into measurable business outcomes',
    ],
    gradient: 'from-amber-500/15 to-yellow-500/8',
    border: 'border-amber-400/20',
    avatarBg: 'from-amber-500 to-yellow-600',
  },
  {
    initials: 'MB',
    photo: '/mirza.png',
    name: 'Mirza Mohan Bethune',
    title: 'Admin and Ops',
    bio: [
      '4+ years of experience in Operations, Administration, Compliance, and HR.',
      'TISS, Hyderabad graduate with professional experience across government, non-profit, and startup sectors.',
      'Passionate about building efficient public processes, supporting public operations, and enabling organizational growth along with a proven track record of supporting government projects, and driving operational excellence in fast-paced and mission-driven environments.',
    ],
    gradient: 'from-purple-500/15 to-fuchsia-500/8',
    border: 'border-purple-400/20',
    avatarBg: 'from-purple-600 to-fuchsia-700',
  },
  {
    initials: 'PM',
    photo: '/palak.png',
    name: 'Palak Makwana',
    title: 'AI Engineer',
    bio: [
      '2+ years of experience in AI Engineering — building scalable AI and Full-Stack solutions from development to deployment.',
      'Specializes in Generative AI, LLMs, and Full-Stack Development, creating intelligent, production-ready applications.',
      'Hands-on experience across the AI lifecycle — from model development and API integration to cloud deployment.',
      'Passionate about solving real-world business challenges with scalable, efficient, and innovative AI solutions.',
    ],
    gradient: 'from-rose-500/15 to-pink-500/8',
    border: 'border-rose-400/20',
    avatarBg: 'from-rose-600 to-pink-700',
  },
  {
    initials: 'TS',
    photo: '/tarun.png',
    name: 'Tarun Sahu',
    title: 'Sr. LLM',
    bio: [
      '6+ years of experience across Data Science, Machine Learning, and Agentic AI.',
      'Specializes in Agentic AI, Enterprise Copilots, Text-to-SQL, and Multi-Agent Solution Architecture.',
      'Proven track record of delivering scalable AI solutions across Manufacturing, Financial Services and Retail domains.',
      'Experienced in translating business requirements into production-ready AI platforms on Azure and AWS.',
    ],
    gradient: 'from-cyan-500/15 to-sky-500/8',
    border: 'border-cyan-400/20',
    avatarBg: 'from-cyan-600 to-sky-700',
  },
];

const PER_PAGE = 2;

function MeetOurTeam() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(TEAM.length / PER_PAGE);

  // non-overlapping pages of two: [0,1] then [2,3], …
  const visibleIdx = Array.from({ length: PER_PAGE }, (_, i) => page * PER_PAGE + i).filter((i) => i < TEAM.length);

  return (
    <section id="meet-our-team" className="py-10 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Our People" title="Meet Our Team" />

        <div key={page} className="page-fade-in">
          <div className="grid md:grid-cols-2 gap-8">
            {visibleIdx.map((idx) => {
              const member = TEAM[idx];
              return (
                <div
                  key={member.initials}
                  className={`service-card rounded-3xl p-8 bg-gradient-to-br ${member.gradient} border ${member.border} shadow-sm hover:shadow-lg transition-all duration-300`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    {member.photo ? (
                      <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-gold-500/40 flex-shrink-0 shadow-md">
                        <img
                          src={member.photo}
                          alt={member.name}
                          className={`w-full h-full object-cover ${member.imgClass ?? 'object-top'}`}
                        />
                      </div>
                    ) : (
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.avatarBg} border-2 border-gold-500/30 flex items-center justify-center flex-shrink-0 shadow-md`}>
                        <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white select-none">
                          {member.initials}
                        </span>
                      </div>
                    )}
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
          <button
            onClick={() => setPage((p) => (p - 1 + pageCount) % pageCount)}
            aria-label="Previous"
            className="w-10 h-10 rounded-full border border-gold-500/30 text-gold-600 flex items-center justify-center hover:bg-gold-500/10 hover:border-gold-500/60 transition-all"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {Array.from({ length: pageCount }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Go to page ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${i === page ? 'bg-gold-500 w-7' : 'bg-navy-200 w-2 hover:bg-gold-400'}`}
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
      <CTABanner />
    </div>
  );
}
