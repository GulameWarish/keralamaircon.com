import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { INDUSTRIES } from '@/data/industries';

export default function IndustriesListPage() {
  return (
    <>
      <SeoHead
        title="Industries We Serve"
        description="Keralam Aircon serves healthcare, hospitality, commercial kitchens, offices, IT parks, pharma, malls, residential buildings, and institutions in Kerala."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Industries', path: '/industries/' },
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">Sector Solutions</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Industries We Serve</h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            Tailored HVAC engineering, equipment supply, and robotic/industrial duct cleaning for
            every commercial, residential, and institutional sector.
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <Link
              key={ind.slug}
              to={`/industries/${ind.slug}/`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={ind.image}
                  alt={ind.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-brand-navy group-hover:text-brand-blue">{ind.name}</h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">{ind.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                  Explore Sector Solutions <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
