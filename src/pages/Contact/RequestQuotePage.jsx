import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';
import GeneralContactForm from '@/components/forms/GeneralContactForm';
import ProductEnquiryForm from '@/components/forms/ProductEnquiryForm';
import InstallationEnquiryForm from '@/components/forms/InstallationEnquiryForm';
import IndustrialCleaningForm from '@/components/forms/IndustrialCleaningForm';

const TABS = [
  { id: 'general', label: 'General Quote' },
  { id: 'installation', label: 'HVAC Installation' },
  { id: 'product', label: 'HVAC Products' },
  { id: 'cleaning', label: 'Industrial Cleaning' },
];

export default function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type');
  const [activeTab, setActiveTab] = useState(
    TABS.some((t) => t.id === initialType) ? initialType : 'general'
  );

  return (
    <>
      <SeoHead
        title="Request a Quote"
        description="Request a tailored quotation for HVAC systems, VRF/VRV installation, robotic duct cleaning, kitchen exhaust degreasing, chilled water flushing, or AMC."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Request a Quote', path: '/request-a-quote/' },
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">Quotation Desk</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Request a Free Quote</h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            Select your enquiry type below to submit project details directly to our engineering and
            service estimation team.
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate max-w-4xl">
          <h2 className="mb-4 text-xl font-bold text-brand-navy">Choose Your Enquiry Category</h2>
          <div className="mb-6 flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-brand-dark hover:border-brand-blue'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'general' && (
            <GeneralContactForm
              mode="quote"
              defaultService={initialType === 'consultancy' ? 'Technical Consultancy' : ''}
              title="General Project & Consultancy Quote"
            />
          )}
          {activeTab === 'installation' && <InstallationEnquiryForm />}
          {activeTab === 'product' && <ProductEnquiryForm />}
          {activeTab === 'cleaning' && <IndustrialCleaningForm />}
        </div>
      </section>
    </>
  );
}
