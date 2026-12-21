import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, ArrowRight } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { PROJECTS, PROJECT_CATEGORIES } from '@/data/projects';

export default function ProjectsListPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SeoHead
        title="Projects & Case Studies"
        description="Explore verified HVAC installation, VRF/VRV, robotic duct cleaning, AHU cleaning, and commercial cooling project executions."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Projects', path: '/projects/' },
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">Portfolio</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Projects &amp; Case Studies</h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            Documented HVAC installations, VRF/VRV deployments, robotic duct cleaning, and AHU restoration executions.
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate">
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-brand-navy text-white'
                    : 'border border-slate-200 bg-white text-brand-dark hover:border-brand-blue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((proj) => (
              <Link
                key={proj.slug}
                to={`/projects/${proj.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    {proj.category}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-brand-navy group-hover:text-brand-blue">
                    {proj.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" /> {proj.industry}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {proj.location}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm text-slate-600">{proj.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    View Project <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
