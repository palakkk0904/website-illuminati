import type { Metadata } from 'next';
import { ArrowRight, Briefcase, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join Illuminati Consulting — open roles in AI, engineering, and business analysis.',
};

const OPEN_ROLES = [
  {
    title: 'Senior Business Analyst',
    type: 'Full-time',
    location: 'Remote',
    description: 'Partner with enterprise clients to identify AI opportunities, define requirements, and translate business needs into actionable AI strategies and roadmaps.',
    requirements: ['5+ years business analysis or consulting', 'Experience with AI/data-driven projects', 'Strong stakeholder management skills', 'Excellent documentation and communication'],
  },
  {
    title: 'AI / ML Engineer',
    type: 'Full-time',
    location: 'Remote',
    description: 'Design, build, and deploy production-grade ML and Gen AI systems — from model training and fine-tuning to RAG pipelines and agentic workflows.',
    requirements: ['3+ years ML / AI engineering', 'Proficiency in Python, PyTorch or TensorFlow', 'Hands-on experience with LLMs and vector stores', 'Cloud platform expertise (AWS / Azure / GCP)'],
  },
  {
    title: 'Full Stack Developer',
    type: 'Full-time',
    location: 'Remote',
    description: 'Build and maintain client-facing AI products, internal tooling, and agentic storefronts — bridging the gap between AI capabilities and polished user experiences.',
    requirements: ['3+ years full stack development', 'React / Next.js and Node.js proficiency', 'Experience integrating REST / AI APIs', 'Strong sense of UI/UX and performance'],
  },
  {
    title: 'Junior Developer',
    type: 'Full-time',
    location: 'Remote',
    description: 'Join our engineering team to support the development of AI-powered products and prototypes. A great opportunity to grow fast in an AI-first environment.',
    requirements: ['1+ years development experience', 'Familiarity with JavaScript / Python', 'Eagerness to learn AI tools and frameworks', 'Strong fundamentals in web or backend development'],
  },
];

export default function CareersPage() {
  return (
    <div className="page-fade-in">

      {/* Hero */}
      <section className="pt-10 pb-6 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="divider-gold mb-5" />
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
            Join the Team
          </h1>
        </div>
      </section>

      {/* Culture — our way of working & values */}
      <section className="pt-8 pb-3 bg-cream-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-base sm:text-lg leading-relaxed text-navy-700/80 text-center">
            Business has a growth idea, a challenge that needs an analytical hack. We help design the solution,
            implement and enable the business to run with it. 
          </p>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-navy-700/80 text-center">
            We would love every team member and our ecosystem partners to bring an{' '}
            <span className="font-bold text-gold-700">entrepreneurial mindset</span> and a{' '}
            <span className="font-bold text-gold-700">“can do” attitude</span> — to{' '}
            <span className="font-bold text-gold-700">be biased for action</span>,{' '}
            <span className="font-bold text-gold-700">be customer centric</span>, {' '}
            <span className="font-bold text-gold-700">be good to your team</span>,{' '}
            <span className="font-bold text-gold-700">deliver like it is your legacy</span>, strive to be the{' '}
            <span className="font-bold text-gold-700">best in what we do</span>, and{' '}
            <span className="font-bold text-gold-700">do it with passion, honesty and integrity !</span> 
            
          </p>
        </div>
      </section>

      {/* Open roles */}
      <section className="pt-4 pb-10 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-black">
              Current Openings
            </h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="space-y-5">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.title}
                className="service-card rounded-2xl p-7 hover:-translate-y-0.5 transition-all duration-300 border border-gold-500/15 hover:border-gold-500/35"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                  <div className="flex-1">
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy-800 mb-2">
                      {role.title}
                    </h3>
                    <div className="flex items-center gap-4 text-xs mb-4 flex-wrap text-gold-600 font-semibold">
                      <span className="flex items-center gap-1"><Briefcase size={11} /> {role.type}</span>
                      <span className="flex items-center gap-1"><MapPin size={11} /> {role.location}</span>
                    </div>
                    <p className="text-[15px] leading-relaxed mb-4 text-navy-600/70">{role.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {role.requirements.map((req) => (
                        <span key={req} className="px-2.5 py-1 rounded-lg text-xs bg-gold-500/8 border border-gold-500/20 text-navy-600/70">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex-shrink-0 lg:pt-1">
                    <a
                      href={`mailto:kaushik.agate@illuminaticonsulting.ai?subject=Application — ${encodeURIComponent(role.title)}&body=Hi Kaushik,%0A%0AI would like to apply for the ${encodeURIComponent(role.title)} role.%0A%0A`}
                      className="btn-gold inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap"
                    >
                      Apply Now <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Speculative */}
          <div className="mt-10 p-8 rounded-2xl text-center bg-cream-50 border border-gold-500/20">
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-navy-800 mb-2">
              Don&apos;t see the right role?
            </h3>
            <p className="text-sm mb-5 max-w-md mx-auto text-navy-600/70">
              We are always interested in exceptional practitioners. Send us a note.
            </p>
            <a
              href="mailto:kaushik.agate@illuminaticonsulting.ai?subject=Speculative Application&body=Hi Kaushik,%0A%0AI would like to introduce myself and explore opportunities at Illuminati Consulting.%0A%0A"
              className="btn-gold inline-flex items-center gap-2 px-8 py-2.5 rounded-full text-sm font-semibold"
            >
              Send a Note <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
