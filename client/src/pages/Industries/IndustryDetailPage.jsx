import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { getIndustryBySlug } from '@/data/industries';
import { HVAC_SOLUTIONS } from '@/data/solutions';
import { INDUSTRIAL_SERVICES } from '@/data/services';
import GeneralContactForm from '@/components/forms/GeneralContactForm';
import NotFoundPage from '@/pages/NotFoundPage';

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return <NotFoundPage />;
  }

  const relatedSolutions = HVAC_SOLUTIONS.filter((s) => industry.solutions.includes(s.slug));
  const relatedServices = INDUSTRIAL_SERVICES.filter((s) => industry.services.includes(s.slug));

  return (
    <>
      <SeoHead
        title={`${industry.name} HVAC Solutions`}
        description={industry.summary}
        image={industry.image}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Industries', path: '/industries/' },
          { label: industry.name, path: `/industries/${industry.slug}/` },
        ]}
      />

      <section className="bg-brand-navy py-16 text-white">
        <div className="container-corporate grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to="/industries/" className="text-xs font-semibold uppercase tracking-wider text-brand-sky hover:underline">
              ← Industries We Serve
            </Link>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{industry.name}</h1>
            <p className="mt-4 text-base text-sky-100">{industry.summary}</p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={industry.image}
              alt={industry.name}
              className="h-64 w-full rounded-2xl border border-white/15 object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-bold text-brand-navy">HVAC &amp; Air Hygiene Requirements</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {industry.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-brand-light/40 p-4">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-navy">Key Benefits for {industry.name}</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {industry.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="text-base font-bold text-brand-navy">Recommended HVAC Solutions</h3>
                <ul className="mt-3 space-y-2">
                  {relatedSolutions.map((sol) => (
                    <li key={sol.slug}>
                      <Link to={`/hvac-solutions/${sol.slug}/`} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline">
                        <span>{sol.shortTitle}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="text-base font-bold text-brand-navy">Recommended Cleaning Services</h3>
                <ul className="mt-3 space-y-2">
                  {relatedServices.map((svc) => (
                    <li key={svc.slug}>
                      <Link to={`/services/${svc.slug}/`} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline">
                        <span>{svc.shortTitle}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <GeneralContactForm
                mode="quote"
                title={`Enquire for ${industry.name}`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
