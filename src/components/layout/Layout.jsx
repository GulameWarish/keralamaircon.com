import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/navigation/Header';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/common/FloatingWhatsApp';
import MobileStickyBar from '@/components/common/MobileStickyBar';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import { initGA4 } from '@/utils/analytics';

export default function Layout() {
  useEffect(() => {
    initGA4();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white pb-16 text-brand-dark md:pb-0">
      <Header />
      <main className="flex-1">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileStickyBar />
    </div>
  );
}
