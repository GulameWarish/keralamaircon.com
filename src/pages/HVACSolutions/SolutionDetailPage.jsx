import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, HelpCircle } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { getSolutionBySlug, HVAC_SOLUTIONS } from '@/data/solutions';
import ShortQuoteForm from '@/components/forms/ShortQuoteForm';
import NotFoundPage from '@/pages/NotFoundPage';

export default function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return <NotFoundPage />;
  }

  const related = HVAC_SOLUTIONS.filter((s) => solution.relatedSlugs?.includes(s.slug));

  return (
    <>
      <SeoHead
        title={solution.title}
        description={solution.summary}
        image={solution.heroImage}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'HVAC Solutions', path: '/hvac-solutions/' },
          { label: solution.shortTitle, path: `/hvac-solutions/${solution.slug}/` },
        ]}
        schema={[
          {
            '@type': 'Service',
            name: solution.title,
            description: solution.summary,
            provider: { '@type': 'Organization', name: 'Keralam Aircon India Private Limited' },
            areaServed: 'Kerala, India',
          },
          ...(solution.faqs?.length
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: solution.faqs.map((faq) => ({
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
      <section className="relative bg-brand-navy py-16 text-white">
        <div className="container-corporate grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to="/hvac-solutions/" className="text-xs font-semibold uppercase tracking-wider text-brand-sky hover:underline">
              ← HVAC Solutions
            </Link>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{solution.title}</h1>
            <p className="mt-4 text-base text-sky-100">{solution.summary}</p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={solution.heroImage}
              alt={solution.title}
              className="h-64 w-full rounded-2xl border border-white/15 object-cover shadow-xl sm:h-72"
            />
          </div>
        </div>
      </section>

      {/* Main Content + Enquiry Form */}
      <section className="section-padding bg-white">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-bold text-brand-navy">Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{solution.description}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-brand-light/60 p-6">
                <h3 className="text-lg font-bold text-brand-navy">Key Features</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  {solution.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-brand-light/60 p-6">
                <h3 className="text-lg font-bold text-brand-navy">Benefits</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  {solution.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-brand-navy">Typical Applications</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {solution.applications.map((app) => (
                  <span key={app} className="rounded-full border border-slate-200 bg-brand-light px-4 py-1.5 text-xs font-semibold text-brand-navy">
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {solution.gallery?.length > 1 && (
              <div>
                <h3 className="text-xl font-bold text-brand-navy">Solution Gallery</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {solution.gallery.map((img, i) => (
                    <img
                      key={img}
                      src={img}
                      alt={`${solution.shortTitle} view ${i + 1}`}
                      loading="lazy"
                      className="h-40 w-full rounded-xl border border-slate-200 object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

            {solution.faqs?.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-brand-navy">Frequently Asked Questions</h3>
                <div className="mt-4 space-y-3">
                  {solution.faqs.map((faq) => (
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
              <ShortQuoteForm defaultService={solution.shortTitle} title={`Quick Quote: ${solution.shortTitle}`} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      {related.length > 0 && (
        <section className="section-padding bg-brand-light">
          <div className="container-corporate">
            <h2 className="text-2xl font-bold text-brand-navy">Related HVAC Solutions</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/hvac-solutions/${rel.slug}/`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-blue"
                >
                  <h3 className="font-bold text-brand-navy group-hover:text-brand-blue">{rel.shortTitle}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{rel.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
