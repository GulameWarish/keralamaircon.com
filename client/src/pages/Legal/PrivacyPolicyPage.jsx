import SeoHead from '@/components/common/SeoHead';
import { COMPANY_CONFIG } from '@/config/company';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description={`Read the Privacy Policy for ${COMPANY_CONFIG.name} covering customer enquiry data, storage security, and contact rights.`}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Privacy Policy', path: '/privacy-policy/' },
        ]}
      />
      <section className="section-padding bg-white">
        <div className="container-corporate max-w-4xl space-y-6 text-sm leading-relaxed text-slate-700">
          <h1 className="text-3xl font-extrabold text-brand-navy">Privacy Policy</h1>
          <p>
            {COMPANY_CONFIG.name} respects your privacy and is committed to protecting the
            information you share with us through {COMPANY_CONFIG.domain}.
          </p>
          <h2 className="text-lg font-bold text-brand-navy">1. Information We Collect</h2>
          <p>
            When you submit a contact message, quotation request, product enquiry, or industrial
            cleaning enquiry, we collect your name, company name, phone number, email address,
            location, project requirements, and optional uploaded project files.
          </p>
          <h2 className="text-lg font-bold text-brand-navy">2. How We Use Information</h2>
          <p>
            Submitted information is used solely to respond to your enquiries, prepare technical
            proposals or quotations, coordinate site inspections, and deliver requested HVAC or
            industrial cleaning services. We do not sell or rent customer contact data.
          </p>
          <h2 className="text-lg font-bold text-brand-navy">3. Data Storage &amp; Security</h2>
          <p>
            Enquiry records are stored securely in our protected database with Row Level Security
            policies restricting public read access. Uploaded project attachments are stored in
            private access-controlled storage.
          </p>
          <h2 className="text-lg font-bold text-brand-navy">4. Contact</h2>
          <p>
            For questions regarding your submitted data, please contact us at{' '}
            <a href={`mailto:${COMPANY_CONFIG.contact.email}`} className="text-brand-blue underline">
              {COMPANY_CONFIG.contact.email}
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}
