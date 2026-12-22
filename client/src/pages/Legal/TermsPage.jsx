import SeoHead from '@/components/common/SeoHead';
import { COMPANY_CONFIG } from '@/config/company';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms and Conditions"
        description={`Review the Terms and Conditions for ${COMPANY_CONFIG.name} governing website usage, HVAC quotations, and service enquiries.`}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Terms and Conditions', path: '/terms-and-conditions/' },
        ]}
      />
      <section className="section-padding bg-white">
        <div className="container-corporate max-w-4xl space-y-6 text-sm leading-relaxed text-slate-700">
          <h1 className="text-3xl font-extrabold text-brand-navy">Terms and Conditions</h1>
          <p>
            By accessing {COMPANY_CONFIG.domain}, operated by {COMPANY_CONFIG.name}, you agree to
            the following terms governing website usage and service/product enquiries.
          </p>
          <h2 className="text-lg font-bold text-brand-navy">1. Enquiries &amp; Quotations</h2>
          <p>
            Information displayed on this website—including HVAC product descriptions, technical
            overview specifications, and service scopes—is for informational and enquiry purposes.
            Final pricing, equipment availability, and project timelines are confirmed only via
            formal written quotations following technical evaluation.
          </p>
          <h2 className="text-lg font-bold text-brand-navy">2. Intellectual Property</h2>
          <p>
            The Keralam Aircon name, official logo, and website content are the property of{' '}
            {COMPANY_CONFIG.name}. Manufacturer brand logos remain the trademarks of their
            respective owners.
          </p>
          <h2 className="text-lg font-bold text-brand-navy">3. Governing Law</h2>
          <p>
            These terms are governed by the laws of India.
          </p>
        </div>
      </section>
    </>
  );
}
