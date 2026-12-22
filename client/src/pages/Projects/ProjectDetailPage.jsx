import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Building2, MapPin, Calendar } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { getProjectBySlug } from '@/data/projects';
import GeneralContactForm from '@/components/forms/GeneralContactForm';
import NotFoundPage from '@/pages/NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={project.title}
        description={project.summary}
        image={project.image}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Projects', path: '/projects/' },
          { label: project.title, path: `/projects/${project.slug}/` },
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <Link to="/projects/" className="text-xs font-semibold uppercase tracking-wider text-brand-sky hover:underline">
            ← All Projects
          </Link>
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-sky-200">{project.category}</p>
          <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">{project.title}</h1>
          <div className="mt-4 flex flex-wrap gap-5 text-xs text-sky-100">
            <span className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4 text-brand-sky" /> {project.industry}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-sky" /> {project.location}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4 text-brand-sky" /> {project.completionDate}</span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <img
              src={project.image}
              alt={project.title}
              className="h-80 w-full rounded-2xl border border-slate-200 object-cover shadow-card sm:h-96"
            />

            <div>
              <h2 className="text-2xl font-bold text-brand-navy">Project Summary</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{project.summary}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-brand-navy">Scope of Work</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {project.scopeOfWork.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-brand-light/60 p-6">
              <h3 className="text-lg font-bold text-brand-navy">Service Methodology</h3>
              <p className="mt-2 text-sm text-slate-700">{project.methodology}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-brand-navy">Results &amp; Outcomes</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.beforeAfterImages?.length > 1 && (
              <div>
                <h3 className="text-xl font-bold text-brand-navy">Before &amp; After / Execution Gallery</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.beforeAfterImages.map((img, i) => (
                    <img
                      key={img}
                      src={img}
                      alt={`${project.title} gallery ${i + 1}`}
                      loading="lazy"
                      className="h-48 w-full rounded-xl border border-slate-200 object-cover"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <GeneralContactForm mode="quote" title="Discuss a Similar Project" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
