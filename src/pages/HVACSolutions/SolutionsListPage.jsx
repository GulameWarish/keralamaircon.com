import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { HVAC_SOLUTIONS } from '@/data/solutions';

export default function SolutionsListPage() {
  return (
    <>
      <SeoHead
        title="HVAC Solutions & Contractors in Kerala"
        description="Explore Keralam Aircon's HVAC solutions in Kerala: VRF/VRV systems, central AC, commercial & industrial HVAC, chillers, AHUs, and maintenance."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'HVAC Solutions', path: '/hvac-solutions/' },
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">Engineering &amp; Climate Control</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">HVAC Solutions</h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            Turnkey HVAC design, multi-brand equipment supply, precision installation, and lifecycle maintenance for residential, commercial, and institutional buildings.
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {HVAC_SOLUTIONS.map((sol) => (
            <Link
              key={sol.slug}
              to={`/hvac-solutions/${sol.slug}/`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={sol.heroImage}
                  alt={sol.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-brand-navy group-hover:text-brand-blue">{sol.shortTitle}</h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">{sol.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                  View Solution <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
