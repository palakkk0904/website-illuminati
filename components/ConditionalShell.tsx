'use client';

import { usePathname } from 'next/navigation';
import Navigation from './Navigation';
import Footer from './Footer';

export default function ConditionalShell({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname();
  const isLanding = pathname === '/';

  return (
    <>
      <Navigation />
      <main className={isLanding ? '' : 'flex-1'}>{children}</main>
      {!isLanding && <Footer />}
    </>
  );
}
