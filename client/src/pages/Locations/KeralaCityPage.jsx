import { useParams, Link } from 'react-router-dom';
import { MapPin, CheckCircle2, ArrowRight, Phone, HelpCircle } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { getKeralaCityBySlug, KERALA_CITIES } from '@/data/keralaCities';
import { COMPANY_CONFIG } from '@/config/company';
import ShortQuoteForm from '@/components/forms/ShortQuoteForm';
import NotFoundPage from '@/pages/NotFoundPage';

export default function KeralaCityPage() {
  const { slug } = useParams();
  const city = getKeralaCityBySlug(slug);

  if (!city) {
    return <NotFoundPage />;
  }

  const otherCities = KERALA_CITIES.filter((c) => c.slug !== city.slug);

  return (
    <>
      <SeoHead
        title={city.seoTitle || city.title}
        description={city.description}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Kerala Locations', path: `/locations/${city.slug}/` },
          { label: city.name, path: `/locations/${city.slug}/` },
        ]}
        schema={[
          {
            '@type': 'LocalBusiness',
            name: `${COMPANY_CONFIG.name} — ${city.name}`,
            description: city.description,
            telephone: COMPANY_CONFIG.contact.phoneDisplay,
            email: COMPANY_CONFIG.contact.email,
            areaServed: {
              '@type': 'City',
              name: `${city.name}, Kerala`,
            },
            address: {
              '@type': 'PostalAddress',
              streetAddress: '16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva',
              addressLocality: 'Kochi',
              addressRegion: 'Kerala',
              postalCode: '683102',
              addressCountry: 'IN',
            },
          },
          ...(city.faqs?.length
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: city.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.q,
                    acceptedAnswer: { '@type': 'Answer', text: faq.a },
                  })),
                },
              ]
            : []),
        ]}
      />

      <section className="bg-brand-navy py-16 text-white">
        <div className="container-corporate grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-sky">
              <MapPin className="h-3.5 w-3.5" /> {city.name}, {city.district} District, Kerala
            </span>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {city.title}
            </h1>
            <p className="mt-4 text-base text-sky-100">{city.heroSummary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={COMPANY_CONFIG.contact.phoneHref} className="btn-accent">
                <Phone className="h-4 w-4" />
                <span>Call {COMPANY_CONFIG.contact.phoneDisplay}</span>
              </a>
              <Link to="/services/robotic-duct-cleaning/" className="btn-secondary">
                Explore Robotic Duct Cleaning
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/assets/hero/vrf-rooftop-engineer-hero.webp"
              alt={`HVAC and Robotic Duct Cleaning in ${city.name}, Kerala`}
              className="h-64 w-full rounded-2xl border border-white/15 object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-bold text-brand-navy">
                Local HVAC &amp; Air Hygiene Expertise in {city.name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{city.localContext}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-brand-light/60 p-6">
              <h3 className="text-lg font-bold text-brand-navy">
                Key Services Available in {city.name}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {city.priorityServices.map((svc) => (
                  <li key={svc} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-brand-navy">
                Areas We Cover in &amp; Around {city.name}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {city.keyAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-slate-200 bg-brand-light px-4 py-1.5 text-xs font-semibold text-brand-navy"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {city.projectLinks?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-brand-navy">
                  Verified Reference Portfolio Executions
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Explore documented HVAC and duct cleaning executions from our portfolio:
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {city.projectLinks.map((pl) => (
                    <Link
                      key={pl.path}
                      to={pl.path}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-brand-navy transition hover:border-brand-blue hover:text-brand-blue"
                    >
                      <span>{pl.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {city.faqs?.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-brand-navy">
                  Frequently Asked Questions — {city.name}
                </h3>
                <div className="mt-3 space-y-3">
                  {city.faqs.map((faq) => (
                    <div key={faq.q} className="rounded-xl border border-slate-200 bg-brand-light/40 p-4">
                      <p className="flex items-start gap-2 text-sm font-bold text-brand-navy">
                        <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                        <span>{faq.q}</span>
                      </p>
                      <p className="mt-1.5 pl-6 text-sm text-slate-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold text-brand-navy">Other Kerala Service Locations</h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {otherCities.map((oc) => (
                  <Link
                    key={oc.slug}
                    to={`/locations/${oc.slug}/`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-brand-navy transition hover:border-brand-blue hover:text-brand-blue"
                  >
                    <span>HVAC &amp; Duct Cleaning in {oc.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <ShortQuoteForm
                defaultService={`HVAC / Duct Cleaning in ${city.name}, Kerala`}
                defaultCity={city.name}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
