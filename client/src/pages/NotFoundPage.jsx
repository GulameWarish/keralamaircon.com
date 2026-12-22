import { Link } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" description="The requested page could not be found." noindex />
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-blue">404 Error</p>
        <h1 className="mt-2 text-3xl font-extrabold text-brand-navy sm:text-4xl">Page Not Found</h1>
        <p className="mt-3 max-w-md text-sm text-slate-600">
          The page you are looking for may have been moved or does not exist. Explore our HVAC
          solutions, products, or industrial cleaning services below.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">Back to Home</Link>
          <Link to="/hvac-solutions/" className="btn-secondary">HVAC Solutions</Link>
          <Link to="/services/" className="btn-secondary">Industrial Services</Link>
        </div>
      </section>
    </>
  );
}
