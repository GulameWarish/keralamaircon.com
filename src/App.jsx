import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import ScrollToTop from '@/components/common/ScrollToTop';

const KeralamCursor = lazy(() => import('./components/common/KeralamCursor'));

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const SolutionsListPage = lazy(() => import('@/pages/HVACSolutions/SolutionsListPage'));
const SolutionDetailPage = lazy(() => import('@/pages/HVACSolutions/SolutionDetailPage'));
const ProductsPage = lazy(() => import('@/pages/Products/ProductsPage'));
const ProductDetailPage = lazy(() => import('@/pages/Products/ProductDetailPage'));
const ServicesListPage = lazy(() => import('@/pages/Services/ServicesListPage'));
const ServiceDetailPage = lazy(() => import('@/pages/Services/ServiceDetailPage'));
const IndustriesListPage = lazy(() => import('@/pages/Industries/IndustriesListPage'));
const IndustryDetailPage = lazy(() => import('@/pages/Industries/IndustryDetailPage'));
const ProjectsListPage = lazy(() => import('@/pages/Projects/ProjectsListPage'));
const ProjectDetailPage = lazy(() => import('@/pages/Projects/ProjectDetailPage'));
const BlogListPage = lazy(() => import('@/pages/Blog/BlogListPage'));
const BlogDetailPage = lazy(() => import('@/pages/Blog/BlogDetailPage'));
const KeralaCityPage = lazy(() => import('@/pages/Locations/KeralaCityPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const RequestQuotePage = lazy(() => import('@/pages/Contact/RequestQuotePage'));
const PrivacyPolicyPage = lazy(() => import('@/pages/Legal/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('@/pages/Legal/TermsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-brand-light border-t-brand-navy" />
    </div>
  );
}

export default function App() {
  const [enableDesktopCursor, setEnableDesktopCursor] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: coarse)').matches) {
      setEnableDesktopCursor(true);
    }
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {enableDesktopCursor && (
        <Suspense fallback={null}>
          <KeralamCursor />
        </Suspense>
      )}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />

            <Route path="/hvac-solutions" element={<SolutionsListPage />} />
            <Route path="/hvac-solutions/:slug" element={<SolutionDetailPage />} />

            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product-category/:slug" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />

            <Route path="/services" element={<ServicesListPage />} />
            <Route path="/services/normal-duct-cleaning" element={<Navigate to="/services/manual-duct-cleaning/" replace />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />

            <Route path="/industries" element={<IndustriesListPage />} />
            <Route path="/industries/:slug" element={<IndustryDetailPage />} />

            <Route path="/projects" element={<ProjectsListPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />

            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />

            <Route path="/locations/:slug" element={<KeralaCityPage />} />

            <Route path="/contact" element={<ContactPage />} />
            <Route path="/request-a-quote" element={<RequestQuotePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
