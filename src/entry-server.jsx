import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/Home/HomePage';
import AboutPage from '@/pages/About/AboutPage';
import SolutionsListPage from '@/pages/HVACSolutions/SolutionsListPage';
import SolutionDetailPage from '@/pages/HVACSolutions/SolutionDetailPage';
import ProductsPage from '@/pages/Products/ProductsPage';
import ProductDetailPage from '@/pages/Products/ProductDetailPage';
import ServicesListPage from '@/pages/Services/ServicesListPage';
import ServiceDetailPage from '@/pages/Services/ServiceDetailPage';
import IndustriesListPage from '@/pages/Industries/IndustriesListPage';
import IndustryDetailPage from '@/pages/Industries/IndustryDetailPage';
import ProjectsListPage from '@/pages/Projects/ProjectsListPage';
import ProjectDetailPage from '@/pages/Projects/ProjectDetailPage';
import BlogListPage from '@/pages/Blog/BlogListPage';
import BlogDetailPage from '@/pages/Blog/BlogDetailPage';
import KeralaCityPage from '@/pages/Locations/KeralaCityPage';
import ContactPage from '@/pages/Contact/ContactPage';
import RequestQuotePage from '@/pages/Contact/RequestQuotePage';
import PrivacyPolicyPage from '@/pages/Legal/PrivacyPolicyPage';
import TermsPage from '@/pages/Legal/TermsPage';
import NotFoundPage from '@/pages/NotFoundPage';

export function render(url) {
  globalThis.__SSR_SEO__ = {};
  const html = renderToString(
    <StaticRouter location={url}>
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
    </StaticRouter>
  );
  const seo = globalThis.__SSR_SEO__;
  return { html, seo };
}
