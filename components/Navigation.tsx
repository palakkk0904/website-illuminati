'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useCallback, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

/* ── Dropdown definitions ─────────────────────────────── */
const DROPDOWNS: Record<string, { label: string; href: string; disabled?: boolean }[]> = {
  'About Us': [
    { label: 'Who We Are',    href: '/home#who-we-are'    },
    { label: 'Why Us',        href: '/home#why-us'        },
    { label: 'Meet Our Team', href: '/home#meet-our-team' },
  ],
  'Our Services & Offerings': [
    { label: 'Our AI Offerings',                               href: '/services#offerings'  },
    { label: 'Roles we Play', href: '/services#engagement' },
  ],
  'Explore Hub': [
    { label: 'Use Cases Library',           href: '/explore#use-cases' },
    { label: 'POCs, Pilots & Demo Results', href: '/explore#demos'     },
    { label: 'Agentic Storefront — Coming Soon', href: '/storefront', disabled: true },
  ],
};

const NAV_LINKS: { label: string; href: string; disabled?: boolean }[] = [
  { label: 'About Us',                 href: '/home'     },
  { label: 'Our Services & Offerings', href: '/services' },
  { label: 'Explore Hub',              href: '/explore'  },
  { label: 'Leadership Speaks',        href: '/clients', disabled: true },
  { label: 'Partners & Advisors',      href: '/partners', disabled: true },
  { label: 'Careers',                  href: '/careers'  },
  { label: 'Contact Us',               href: '/contact'  },
];

export default function Navigation() {
  const pathname      = usePathname();
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [openMenu,    setOpenMenu]    = useState<string | null>(null);
  const closeTimer    = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHome        = pathname === '/';

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (mobileOpen) document.body.classList.add('mobile-menu-open');
    else            document.body.classList.remove('mobile-menu-open');
    return () => document.body.classList.remove('mobile-menu-open');
  }, [mobileOpen]);

  useEffect(() => { setMobileOpen(false); setOpenMenu(null); }, [pathname]);

  const transparent = isHome && !scrolled && !mobileOpen;

  const openDropdown  = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (DROPDOWNS[label]) setOpenMenu(label);
  };
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 180);
  };

  // Logo is the ONLY control that replays the intro video.
  // On the landing page it replays in place; elsewhere it returns to it.
  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === '/') e.preventDefault();
    window.dispatchEvent(new CustomEvent('illuminati:replay-intro'));
  };

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          transparent
            ? 'bg-transparent'
            : 'bg-navy-900 shadow-sm border-b border-gold-500/15',
        ].join(' ')}>
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 lg:h-18 gap-6">

            {/* Logo */}
            <Link href="/"
                  onClick={handleLogoClick}
                  className="flex items-center gap-2.5 group flex-shrink-0"
                  aria-label="Illuminati Consulting — replay intro animation">
              <img src="/logowhite.png" alt="Illuminati Consulting" className="w-9 h-9 object-contain" />
              <div className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-wide font-[family-name:var(--font-ibm-plex-sans)] text-white">
                  Illuminati
                </span>
                <span className="text-[10px] font-semibold tracking-[0.15em] uppercase font-[family-name:var(--font-ibm-plex-sans)] text-gold-400">
                  Consulting
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden xl:flex flex-1 items-center justify-evenly" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const active  = pathname === link.href;
                const hasMenu = !!DROPDOWNS[link.label];
                const isOpen  = openMenu === link.label;

                if (link.disabled) {
                  return (
                    <div key={link.href} className="relative">
                      <span className="px-3 py-1.5 text-[14.5px] font-medium rounded-md whitespace-nowrap flex items-center gap-1.5 text-white/40 cursor-default select-none">
                        {link.label}
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gold-500/15 text-gold-400 border border-gold-500/30">
                          Coming Soon
                        </span>
                      </span>
                    </div>
                  );
                }

                return (
                  <div key={link.href} className="relative"
                       onMouseEnter={() => openDropdown(link.label)}
                       onMouseLeave={closeDropdown}>
                    <Link
                      href={link.href}
                      className={[
                        'px-3 py-1.5 text-[14.5px] font-medium rounded-md transition-all duration-200 relative group whitespace-nowrap flex items-center gap-1',
                        active
                          ? 'text-gold-400'
                          : 'text-white/80 hover:text-white',
                      ].join(' ')}>
                      {link.label}
                      {hasMenu && (
                        <ChevronDown size={11}
                          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                      )}
                      {active && (
                        <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gold-500 rounded-full" />
                      )}
                    </Link>

                    {/* Dropdown panel */}
                    {hasMenu && isOpen && (
                      <div
                        className="absolute top-full left-0 pt-1 z-50"
                        onMouseEnter={() => openDropdown(link.label)}
                        onMouseLeave={closeDropdown}>
                        <div className="rounded-xl shadow-2xl overflow-hidden min-w-[220px]"
                             style={{
                               background: '#071A14',
                               border: '1px solid rgba(201,168,76,0.22)',
                             }}>
                          {DROPDOWNS[link.label].map((item) => (
                            item.disabled ? (
                              <span key={item.label}
                                    className="block px-4 py-2.5 text-[13.5px] text-white/40 border-b border-white/5 last:border-0 cursor-default select-none">
                                {item.label}
                              </span>
                            ) : (
                              <Link key={item.href} href={item.href}
                                    className="block px-4 py-2.5 text-[13.5px] text-white/70 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                                {item.label}
                              </Link>
                            )
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="xl:hidden p-2 rounded-md transition-colors text-white hover:bg-white/10"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={['fixed inset-0 z-40 xl:hidden transition-all duration-300',
        mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'].join(' ')}>
        <div className={['absolute inset-0 bg-navy-900/70 backdrop-blur-sm transition-opacity duration-300',
          mobileOpen ? 'opacity-100' : 'opacity-0'].join(' ')}
             onClick={() => setMobileOpen(false)} />

        <nav className={['absolute top-0 right-0 h-full w-72 bg-white shadow-2xl flex flex-col transition-transform duration-300',
          mobileOpen ? 'translate-x-0' : 'translate-x-full'].join(' ')}
             aria-label="Mobile navigation">
          <div className="flex items-center justify-between px-6 py-5 border-b border-cream-100">
            <span className="text-sm font-semibold text-navy-800 font-[family-name:var(--font-ibm-plex-sans)]">
              Illuminati Consulting
            </span>
            <button onClick={() => setMobileOpen(false)}
                    className="p-1.5 rounded-md text-navy-600 hover:bg-cream-100 transition-colors"
                    aria-label="Close menu">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4">
            {NAV_LINKS.map((link, idx) => {
              const active  = pathname === link.href;
              const hasMenu = !!DROPDOWNS[link.label];
              const mOpen   = openMenu === link.label;

              if (link.disabled) {
                return (
                  <div key={link.href} className="flex items-center gap-2 px-6 py-3"
                       style={{ animationDelay: `${idx * 40}ms` }}>
                    <span className="text-sm font-medium text-navy-400 cursor-default select-none">{link.label}</span>
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gold-500/15 text-gold-600 border border-gold-500/30">
                      Coming Soon
                    </span>
                  </div>
                );
              }

              return (
                <div key={link.href}>
                  <div className="flex items-center justify-between">
                    <Link href={link.href}
                          className={['flex-1 flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors',
                            active ? 'text-gold-600 bg-gold-500/5 border-r-2 border-gold-500' : 'text-navy-700 hover:text-navy-900 hover:bg-cream-50',
                          ].join(' ')}
                          style={{ animationDelay: `${idx * 40}ms` }}>
                      {link.label}
                    </Link>
                    {hasMenu && (
                      <button onClick={() => setOpenMenu(mOpen ? null : link.label)}
                              className="px-4 py-3 text-navy-500">
                        <ChevronDown size={14} className={mOpen ? 'rotate-180' : ''} />
                      </button>
                    )}
                  </div>
                  {hasMenu && mOpen && (
                    <div className="bg-cream-50 border-b border-cream-100">
                      {DROPDOWNS[link.label].map(item => (
                        item.disabled ? (
                          <span key={item.label}
                                className="block px-10 py-2.5 text-xs text-navy-400 cursor-default select-none">
                            {item.label}
                          </span>
                        ) : (
                          <Link key={item.href} href={item.href}
                                className="block px-10 py-2.5 text-xs text-navy-600 hover:text-gold-600 transition-colors">
                            {item.label}
                          </Link>
                        )
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="px-6 py-5 border-t border-cream-100">
            <p className="text-xs text-center text-navy-500/70">
              INSIGHTS · ACTION · VALUE
            </p>
          </div>
        </nav>
      </div>

      {!isHome && <div className="h-16 lg:h-18" />}
    </>
  );
}
