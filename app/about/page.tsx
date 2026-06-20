import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, BookOpen, Mic, Globe, Users, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Meet the founding team of Illuminati Consulting — experienced AI leaders with 21+ years of enterprise AI and analytics delivery.',
};

const TEAM = [
  {
    initials: 'MS',
    name: 'Moumita Sarker',
    title: 'Founder & CEO',
    photo: '/founders/moumita.jpg',
    bio: [
      '21 years of AI leadership — from founding HDFC Bank\'s Analytics function to heading the Agentic AI CoE at Deloitte South Asia.',
      'Led Deloitte India\'s AI practice; co-founded Cartesian Consulting; held AI strategy roles at J.P. Morgan in derivative products.',
      'Deep sector expertise across QSR, CPG, FMCG, BFSI, Retail, Hospitality, Auto, and Telecom.',
    ],
    credentials: [
      'Head, Agentic AI Centre of Excellence — Deloitte South Asia',
      'Led Deloitte India AI Practice',
      'Co-Founder, Cartesian Consulting',
      'Founding member, HDFC Bank Analytics',
    ],
    gradient: 'from-blue-500/15 to-purple-500/10',
    border: 'border-blue-400/20',
  },
  {
    initials: 'KA',
    name: 'Kaushik Agate',
    title: 'Business Head',
    photo: '/founders/kaushik.jpg',
    bio: [
      '10+ years across Data & Analytics — spanning the full AI lifecycle from problem framing to production deployment.',
      'Specialises in AI Solution Design: translating complex business problems into robust, scalable AI architectures.',
      'Sector experience across QSR, Auto, Retail, Hospitality, and Pharma.',
    ],
    credentials: [
      'End-to-end AI lifecycle delivery',
      'AI Solution Design & Architecture',
      'Cross-sector: QSR | Auto | Retail | Hospitality | Pharma',
    ],
    gradient: 'from-teal-500/15 to-green-500/10',
    border: 'border-teal-400/20',
  },
];

const CERTIFICATIONS = [
  'Google Cloud Professional ML Engineer',
  'AWS Certified Machine Learning Specialty',
  'Microsoft Azure AI Engineer',
  'IBM AI Enterprise Workflow',
  'Certified AI Ethics Practitioner',
  'IAPP — AI Governance Professional',
];

const PUBLICATIONS = [
  'Benchmarking LLM Accuracy for Enterprise Knowledge Management (2024)',
  'Agentic AI in Financial Services: Risk, Reward, and the Road Ahead (2024)',
  'From Pilot to Production: Why 70% of Enterprise AI Projects Stall (2023)',
  'AI Governance Frameworks for Regulated Industries (2023)',
];

const ADVISORS = [
  { name: 'Industry Expert 1', role: 'Former CTO, Fortune 500 Retail', initials: 'IE' },
  { name: 'Industry Expert 2', role: 'Professor of AI Ethics, Leading University', initials: 'PE' },
  { name: 'Industry Expert 3', role: 'Managing Director, Global Investment Bank', initials: 'MD' },
];

export default function AboutPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="py-10 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.08)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">Who We Are</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-white leading-tight">
            Small Team. <span className="gold-shimmer">Massive Impact.</span>
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Illuminati Consulting was built on one conviction: enterprise AI should be nimble, outcome-driven, and led by people who have actually done it — not just advised on it.
          </p>
        </div>
      </section>

      {/* Mission strip */}
      <section className="py-6 bg-gold-500">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-navy-900 not-italic">
           "We illuminate the path from AI ambiguity to competitive advantage — with Insights, Action, and Value."
          </p>
        </div>
      </section>

      {/* Founders */}
      <section id="founder" className="py-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">Leadership</span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800">
              Meet the Founders
            </h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {TEAM.map((member) => (
              <div
                key={member.initials}
                className={`service-card rounded-3xl p-8 bg-gradient-to-br ${member.gradient} border ${member.border}`}
              >
                {/* Avatar */}
                <div className="flex items-center gap-5 mb-6">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-navy-800 border-2 border-gold-500/40 flex items-center justify-center flex-shrink-0">
                    <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-gold-400 select-none">
                      {member.initials}
                    </span>
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      onError={undefined}
                    />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy-800">
                      {member.name}
                    </h3>
                    <p className="text-gold-600 text-sm font-semibold mt-0.5">{member.title}</p>
                  </div>
                </div>

                {/* Bio */}
                <ul className="space-y-2.5 mb-6">
                  {member.bio.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-[15px] text-navy-700/80">
                      <span className="text-gold-500 mt-0.5 flex-shrink-0">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Credentials */}
                <div className="border-t border-gold-500/15 pt-5">
                  <p className="text-xs font-bold tracking-widest uppercase text-navy-500/60 mb-3 flex items-center gap-1.5">
                    <Award size={12} /> Credentials
                  </p>
                  <ul className="space-y-1.5">
                    {member.credentials.map((c, i) => (
                      <li key={i} className="text-sm text-navy-600/70 flex items-start gap-1.5">
                        <span className="text-gold-400 mt-0.5">✓</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USP — Why nimble */}
      <section id="usp" className="py-8 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold-500 text-sm font-bold tracking-[0.25em] uppercase">Our Advantage</span>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-800 mb-5">
                Nimble by Design. Effective by Track Record.
              </h2>
              <p className="text-navy-600/70 leading-relaxed mb-5">
                Large consultancies bring large teams, large overhead, and large invoices. We bring the same calibre of thinking — delivered by the people who are actually doing the work, not managing the people doing the work.
              </p>
              <p className="text-navy-600/70 leading-relaxed mb-8">
                Our flat structure means senior experts engage directly with your leadership from day one — accelerating decisions, compressing timelines, and eliminating translation loss.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Users size={16} />, text: 'Senior experts on every engagement' },
                  { icon: <Zap size={16} />, text: 'Strategy to prototype in weeks, not months' },
                  { icon: <Globe size={16} />, text: 'Vendor-agnostic recommendations' },
                  { icon: <Award size={16} />, text: 'Results-first commercial models' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-cream-50 border border-gold-500/10">
                    <div className="text-gold-500 mt-0.5 flex-shrink-0">{item.icon}</div>
                    <p className="text-navy-700 text-sm font-medium leading-tight">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div id="certs">
              <span className="text-gold-500 text-xs font-bold tracking-[0.25em] uppercase flex items-center gap-1.5 mb-5">
                <Award size={12} /> Certifications
              </span>
              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert} className="flex items-center gap-3 p-3.5 rounded-xl bg-cream-50 border border-gold-500/10 hover:border-gold-500/30 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-gold-500/15 flex items-center justify-center flex-shrink-0">
                      <span className="text-gold-600 text-xs">✓</span>
                    </div>
                    <span className="text-sm text-navy-700">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications & Talks */}
      <section id="publications" className="py-8 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Publications */}
            <div>
              <span className="text-gold-500 text-xs font-bold tracking-[0.25em] uppercase flex items-center gap-1.5 mb-5">
                <BookOpen size={12} /> Publications & Research
              </span>
              <ul className="space-y-4">
                {PUBLICATIONS.map((pub, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gold-500/10 hover:border-gold-500/30 transition-colors">
                    <span className="text-gold-500 font-bold text-sm flex-shrink-0">{(i + 1).toString().padStart(2, '0')}</span>
                    <span className="text-[15px] text-navy-700 leading-relaxed">{pub}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Advisors */}
            <div id="advisors">
              <span className="text-gold-500 text-xs font-bold tracking-[0.25em] uppercase flex items-center gap-1.5 mb-5">
                <Mic size={12} /> Advisory Board & Partners
              </span>
              <div className="space-y-4">
                {ADVISORS.map((a) => (
                  <div key={a.name} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-gold-500/10 hover:border-gold-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-navy-800 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-gold-400 font-bold text-sm">{a.initials}</span>
                    </div>
                    <div>
                      <div className="text-base font-semibold text-navy-800">{a.name}</div>
                      <div className="text-sm text-navy-500/70">{a.role}</div>
                    </div>
                  </div>
                ))}
                <div className="p-4 rounded-xl bg-gold-500/5 border border-gold-500/20 text-center">
                  <p className="text-sm text-navy-600/70 italic">
                    Additional partners & sponsors across cloud, data, and AI ecosystems.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-400 cursor-default select-none">
                    View Partners
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gold-500/15 text-gold-600 border border-gold-500/30">
                      Coming Soon
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-navy-900 text-center">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-white mb-4">
            Want to work with us?
          </h2>
          <p className="text-white/50 mb-8 max-w-md mx-auto">
            Schedule a 30-minute strategy conversation with our founders — no sales pitch, just value.
          </p>
          <Link href="/contact" className="btn-gold px-10 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2">
            Schedule a Call <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
