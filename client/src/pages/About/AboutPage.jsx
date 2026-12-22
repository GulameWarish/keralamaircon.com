import { Link } from 'react-router-dom';
import { CheckCircle2, Shield, Target, Eye, ArrowRight } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { COMPANY_CONFIG } from '@/config/company';

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us — HVAC Company in Kerala"
        description={`Learn about ${COMPANY_CONFIG.name} — Kerala's HVAC engineering, air conditioning supply, and robotic duct cleaning solutions provider.`}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us', path: '/about/' },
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

      {/* Page Header */}
      <section className="bg-brand-navy py-16 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">Corporate Profile</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">About {COMPANY_CONFIG.shortName}</h1>
          <p className="mt-4 max-w-2xl text-base text-sky-100">
            {COMPANY_CONFIG.positioning}
          </p>
        </div>
      </section>

      {/* Company Overview & Who We Are */}
      <section className="section-padding bg-white">
        <div className="container-corporate grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">Who We Are</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              <strong>{COMPANY_CONFIG.name}</strong> is a dedicated HVAC solutions, air
              conditioning equipment supply, and industrial duct cleaning services company. We
              serve residential, commercial, healthcare, hospitality, and industrial facilities
              with end-to-end climate control and indoor air hygiene solutions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our operations span importing, exporting, trading, supplying, installing, repairing,
              maintaining, technical consultancy, and specialized robotic &amp; mechanical HVAC
              cleaning services—giving building owners and facility managers a single accountable
              engineering partner.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/assets/hvac/outdoor-units-installation-rack.jpg"
              alt="Keralam Aircon HVAC installation"
              className="h-64 w-full rounded-2xl object-cover shadow-card"
            />
            <img
              src="/assets/services/robotic_duct_cleaning_crawler.jpg"
              alt="Robotic duct inspection and cleaning"
              className="mt-6 h-64 w-full rounded-2xl object-cover shadow-card"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-brand-light">
        <div className="container-corporate grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
            <div className="inline-flex rounded-xl bg-brand-light p-3 text-brand-blue">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-brand-navy">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To be a trusted national benchmark in integrated HVAC engineering and indoor air
              hygiene—delivering energy-efficient cooling systems and cleaner indoor environments
              through modern robotics and disciplined technical service.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
            <div className="inline-flex rounded-xl bg-brand-light p-3 text-brand-green">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-brand-navy">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              To design, supply, install, clean, and maintain HVAC systems with complete
              transparency, verified documentation, and responsive support—helping homes,
              businesses, and critical facilities achieve smarter air and better performance.
            </p>
          </div>
        </div>
      </section>

      {/* Business Activities & Capabilities */}
      <section className="section-padding bg-white">
        <div className="container-corporate grid gap-10 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xl font-bold text-brand-navy">Our Business Activities</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {[
                'Supply, trading, importing & exporting of HVAC equipment',
                'Turnkey HVAC installation & commissioning',
                'Preventive maintenance, repairs & Annual Maintenance Contracts',
                'Robotic CCTV duct inspection & industrial cleaning',
                'Technical consultancy & HVAC retrofitting',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xl font-bold text-brand-navy">HVAC &amp; Industrial Capabilities</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {[
                'VRF / VRV multi-zone & central air conditioning',
                'Chiller plants, AHUs, FCUs & ventilation systems',
                'Robotic & manual HVAC duct cleaning',
                'Commercial kitchen exhaust & hood degreasing',
                'Chilled water flushing, pipeline, AHU & DG stack cleaning',
                'Calibrated Indoor Air Quality (IAQ) testing',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-brand-light/60 p-6">
            <div className="inline-flex rounded-xl bg-white p-2.5 text-brand-navy shadow-sm">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-brand-navy">Quality &amp; Safety Approach</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Every installation and industrial cleaning project follows structured safety and
              quality protocols: nitrogen-purged copper brazing, deep vacuum commissioning,
              HEPA-filtered negative air containment during duct cleaning, non-corrosive AHU coil
              treatments, and timestamped Before &amp; After inspection reporting.
            </p>
          </div>
        </div>

        <div className="container-corporate mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-brand-navy p-8 text-white">
          <div>
            <h3 className="text-2xl font-bold">Ready to discuss your HVAC or cleaning project?</h3>
            <p className="mt-1 text-sm text-sky-100">
              Connect with Keralam Aircon for site inspections, product quotes, or AMC proposals.
            </p>
          </div>
          <Link to="/request-a-quote/" className="btn-accent">
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
