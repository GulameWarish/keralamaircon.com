import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { COMPANY_CONFIG, getWhatsAppUrl } from '@/config/company';
import GeneralContactForm from '@/components/forms/GeneralContactForm';
import { trackPhoneClick, trackWhatsAppClick, trackEmailClick } from '@/utils/analytics';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us — Kochi, Lucknow & Delhi Offices"
        description={`Contact ${COMPANY_CONFIG.name} in Kerala for HVAC products, VRF/VRV installation, robotic duct cleaning, and maintenance enquiries.`}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Contact Us', path: '/contact/' },
        ]}
        schema={{
          '@type': 'LocalBusiness',
          name: COMPANY_CONFIG.name,
          telephone: COMPANY_CONFIG.contact.phoneDisplay,
          email: COMPANY_CONFIG.contact.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva',
            addressLocality: 'Kochi',
            addressRegion: 'Kerala',
            postalCode: '683102',
            addressCountry: 'IN',
          },
        }}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">Get in Touch</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Contact {COMPANY_CONFIG.shortName}</h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            Reach our HVAC engineering, product sales, and industrial duct cleaning teams across India.
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <img
                src={COMPANY_CONFIG.logo.src}
                alt={COMPANY_CONFIG.logo.alt}
                className="h-16 w-auto object-contain"
              />
              <h2 className="mt-4 text-xl font-bold text-brand-navy">{COMPANY_CONFIG.name}</h2>
              <p className="mt-1 text-sm text-slate-600">{COMPANY_CONFIG.positioning}</p>

              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <a href={COMPANY_CONFIG.contact.phoneHref} onClick={() => trackPhoneClick('contact_page')} className="flex items-start gap-3 hover:text-brand-blue">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                  <div>
                    <p className="font-semibold text-brand-navy">Phone</p>
                    <p>{COMPANY_CONFIG.contact.phoneDisplay}</p>
                  </div>
                </a>

                <a href={`mailto:${COMPANY_CONFIG.contact.email}`} onClick={() => trackEmailClick('contact_page')} className="flex items-start gap-3 hover:text-brand-blue">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                  <div>
                    <p className="font-semibold text-brand-navy">Email</p>
                    <p>{COMPANY_CONFIG.contact.email}</p>
                  </div>
                </a>

                {COMPANY_CONFIG.contact.offices.map((office) => (
                  <div key={office.label} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                    <div>
                      <p className="font-semibold text-brand-navy">{office.label}</p>
                      <p>{office.address}</p>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                  <div>
                    <p className="font-semibold text-brand-navy">Business Hours</p>
                    <p>{COMPANY_CONFIG.contact.businessHours}</p>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('contact_page')}
                className="btn-accent mt-6 w-full justify-center"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">Service Coverage</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {COMPANY_CONFIG.serviceCities.map((city) => (
                  <span key={city} className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-navy">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <GeneralContactForm mode="contact" title="Send Us a Message" />
          </div>
        </div>
      </section>
    </>
  );
}
