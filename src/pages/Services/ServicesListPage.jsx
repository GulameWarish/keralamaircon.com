import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { INDUSTRIAL_SERVICES } from '@/data/services';

export default function ServicesListPage() {
  return (
    <>
      <SeoHead
        title="Industrial Duct Cleaning & HVAC Services"
        description="Robotic HVAC duct cleaning, CCTV inspection, commercial kitchen exhaust cleaning, pipeline descaling, chilled water flushing, AHU disinfection & IAQ testing."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services/' },
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">
            Robotic Inspection &amp; Industrial Maintenance
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Industrial Cleaning &amp; Specialised HVAC Services
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            From CCTV-verified robotic duct cleaning and NFPA 96-aligned kitchen exhaust degreasing
            to chilled water system flushing and Annual Maintenance Contracts.
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIAL_SERVICES.map((svc) => (
            <Link
              key={svc.slug}
              to={`/services/${svc.slug}/`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={svc.heroImage}
                  alt={svc.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                  {svc.division}
                </span>
                <h2 className="mt-1 text-xl font-bold text-brand-navy group-hover:text-brand-blue">
                  {svc.shortTitle}
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">{svc.overview}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                  View Service Details <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
