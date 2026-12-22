import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { getServiceBySlug } from '@/data/services';
import ShortQuoteForm from '@/components/forms/ShortQuoteForm';
import NotFoundPage from '@/pages/NotFoundPage';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={service.title}
        description={service.overview}
        image={service.heroImage}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services/' },
          { label: service.shortTitle, path: `/services/${service.slug}/` },
        ]}
        schema={[
          {
            '@type': 'Service',
            name: service.title,
            description: service.overview,
            provider: { '@type': 'Organization', name: 'Keralam Aircon India Private Limited' },
            areaServed: 'Kerala, India',
          },
          ...(service.faqs?.length
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: service.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.q,
                    acceptedAnswer: { '@type': 'Answer', text: faq.a },
                  })),
                },
              ]
            : []),
        ]}
      />

      {/* Hero */}
      <section className="bg-brand-navy py-16 text-white">
        <div className="container-corporate grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to="/services/" className="text-xs font-semibold uppercase tracking-wider text-brand-sky hover:underline">
              ← All Services
            </Link>
            <p className="mt-2 text-xs font-semibold text-sky-200">{service.division}</p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{service.title}</h1>
            <p className="mt-4 text-base text-sky-100">{service.overview}</p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={service.heroImage}
              alt={service.title}
              className="h-64 w-full rounded-2xl border border-white/15 object-cover shadow-xl sm:h-72"
            />
          </div>
        </div>
      </section>

      {/* Main Content + Enquiry Form */}
      <section className="section-padding bg-white">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {/* Problems Solved */}
            <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-6">
              <h2 className="text-xl font-bold text-brand-navy">Problems Solved</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {service.problemsSolved.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Methodology */}
            <div>
              <h2 className="text-2xl font-bold text-brand-navy">Execution Methodology</h2>
              <ol className="mt-4 space-y-3">
                {service.methodology.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-brand-light/40 p-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-brand-dark">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Benefits */}
            <div className="rounded-2xl border border-slate-200 bg-brand-light/60 p-6">
              <h2 className="text-xl font-bold text-brand-navy">Key Benefits</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications */}
            <div>
              <h3 className="text-xl font-bold text-brand-navy">Applications</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.applications.map((app) => (
                  <span key={app} className="rounded-full border border-slate-200 bg-brand-light px-4 py-1.5 text-xs font-semibold text-brand-navy">
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* Service Gallery & Before/After */}
            <div>
              <h3 className="text-xl font-bold text-brand-navy">Service &amp; Inspection Photographs</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {service.gallery.map((img, i) => (
                  <img
                    key={img}
                    src={img}
                    alt={`${service.shortTitle} photo ${i + 1}`}
                    loading="lazy"
                    className="h-48 w-full rounded-xl border border-slate-200 object-cover"
                  />
                ))}
              </div>
            </div>

            {/* FAQs */}
            {service.faqs?.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-brand-navy">Frequently Asked Questions</h3>
                <div className="mt-4 space-y-3">
                  {service.faqs.map((faq) => (
                    <div key={faq.q} className="rounded-xl border border-slate-200 p-4">
                      <p className="flex items-start gap-2 text-sm font-bold text-brand-navy">
                        <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                        <span>{faq.q}</span>
                      </p>
                      <p className="mt-2 pl-6 text-sm text-slate-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <ShortQuoteForm defaultService={service.shortTitle} title={`Quick Quote: ${service.shortTitle}`} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
