'use client';

import Link from 'next/link';
import { Mail, Globe, Share2 } from 'lucide-react';

const FOOTER_LINKS = {
  Company: [
    { label: 'About Us', href: '/home' },
    { label: 'Our Services & Offerings', href: '/services' },
    { label: 'Explore Hub', href: '/explore' },
    { label: 'Careers', href: '/careers' },
  ],
  Resources: [
    { label: 'Use Cases', href: '/explore#use-cases' },
    { label: 'Case Studies', href: '/explore#testimonials' },
    { label: 'Partners & Advisors', href: '/partners' },
    { label: 'Leadership Speaks', href: '/clients' },
  ],
  Connect: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Clients', href: '/clients' },
    { label: 'Become a Partner', href: '/partners' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">

      {/* Main footer */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <img src="/logowhite.png" alt="Illuminati Consulting" className="w-9 h-9 object-contain" />
              <div>
                <div className="text-sm font-semibold font-[family-name:var(--font-ibm-plex-serif)] text-white">Illuminati Consulting</div>
                <div className="text-[10px] text-gold-400/70 tracking-[0.15em] uppercase">Insights · Action · Value</div>
              </div>
            </Link>

            <p className="text-white/50 text-[15px] leading-relaxed max-w-xs mb-6">
              An AI-first advisory firm helping enterprises unlock measurable value through Gen AI, Agentic AI, and Machine Learning — from strategy to production.
            </p>

            <div className="flex gap-3">
              {[
                { icon: <Share2 size={16} />, label: 'LinkedIn', href: '#' },
                { icon: <Globe size={16} />, label: 'Website', href: '#' },
                { icon: <Mail size={16} />, label: 'Email', href: 'mailto:hello@illuminaticonsulting.ai' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/10 hover:border-gold-500/50 flex items-center justify-center text-white/50 hover:text-gold-400 transition-all hover:scale-110"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-white/55 hover:text-gold-300 transition-colors hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Illuminati Consulting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
