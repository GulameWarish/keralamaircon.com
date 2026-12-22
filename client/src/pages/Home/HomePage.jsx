import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Wrench,
  Wind,
  Building2,
  Phone,
  Clock,
  MapPin,
} from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { COMPANY_CONFIG } from '@/config/company';
import { HVAC_BRANDS } from '@/data/navigation';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { INDUSTRIES } from '@/data/industries';
import { PROJECTS } from '@/data/projects';
import { BLOG_POSTS } from '@/data/blog';
import { KERALA_CITIES } from '@/data/keralaCities';

const CORE_SERVICES = [
  { title: 'VRF / VRV Systems', path: '/hvac-solutions/vrf-vrv-systems/', desc: 'Multi-zone inverter cooling for villas, offices, and hotels.' },
  { title: 'HVAC Installation', path: '/hvac-solutions/hvac-installation/', desc: 'Precision piping, ducting, pressure testing, and commissioning.' },
  { title: 'HVAC Maintenance', path: '/hvac-solutions/hvac-maintenance/', desc: 'Diagnostic repair, PCB troubleshooting, and preventive AMC.' },
  { title: 'Robotic Duct Cleaning', path: '/services/robotic-duct-cleaning/', desc: 'CCTV-guided crawler inspection and HEPA rotary duct cleaning.' },
  { title: 'Manual Duct Cleaning', path: '/services/manual-duct-cleaning/', desc: 'Mechanical brush-and-vacuum duct cleaning for homes and offices.' },
  { title: 'Kitchen Exhaust Cleaning', path: '/services/kitchen-exhaust-cleaning/', desc: 'Hood, plenum, riser, and exhaust fan degreasing for fire safety.' },
  { title: 'Pipeline Cleaning', path: '/services/pipeline-cleaning/', desc: 'Internal CCTV inspection and high-pressure pipeline descaling.' },
  { title: 'Chilled Water System Cleaning', path: '/services/chilled-water-system-cleaning/', desc: 'Closed-loop flushing, sludge removal, and condenser brushing.' },
  { title: 'AHU Cleaning', path: '/services/ahu-cleaning/', desc: 'Cooling coil jet-wash, drain pan sanitization, and disinfection.' },
  { title: 'DG Stack Cleaning', path: '/services/dg-stack-cleaning/', desc: 'Exhaust stack soot and carbon residue removal.' },
  { title: 'Indoor Air Quality Testing', path: '/services/indoor-air-quality-testing/', desc: 'Calibrated CO₂, PM2.5, airflow velocity, and pressure audits.' },
  { title: 'HVAC Retrofitting', path: '/services/hvac-retrofitting/', desc: 'Energy-saving inverter VRF and EC/VFD plant upgrades.' },
];

const WHY_CHOOSE_ITEMS = [
  'Complete HVAC Solutions',
  'Professional Engineering Approach',
  'Advanced Robotic Inspection',
  'Technical Expertise',
  'Quality-Focused Services',
  'Residential & Commercial Experience',
  'Industrial Cleaning Capabilities',
  'Responsive Customer Support',
  'Structured Maintenance Services',
  'Energy-Efficient Cooling Solutions',
];

export default function HomePage() {
  return (
    <>
      <SeoHead
        title="HVAC Solutions & Robotic Duct Cleaning in Kerala"
        description="Keralam Aircon delivers HVAC engineering, VRF/VRV air conditioning, robotic duct inspection, and industrial cleaning across Kochi and all of Kerala."
        schema={{
          '@type': 'LocalBusiness',
          name: COMPANY_CONFIG.name,
          url: `${COMPANY_CONFIG.domain}/`,
          telephone: COMPANY_CONFIG.contact.phoneDisplay,
          email: COMPANY_CONFIG.contact.email,
          areaServed: 'Kerala, India',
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

      {/* Section 1: Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-[#094785] to-brand-blue text-white">
        <div className="container-corporate relative z-10 grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-100">
              {COMPANY_CONFIG.tagline}
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Complete HVAC Solutions. Smarter Air. Better Performance.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-sky-100 sm:text-lg">
              {COMPANY_CONFIG.name} delivers integrated HVAC engineering, air conditioning products,
              industrial duct cleaning, and maintenance solutions for residential, commercial, and
              industrial environments.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/hvac-solutions/"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-brand-navy shadow-lg transition hover:bg-brand-light"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/request-a-quote/"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-brand-green/90"
              >
                <span>Request a Free Quote</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-2xl">
              <img
                src="/assets/hero/vrf-rooftop-engineer-hero.webp"
                alt="Commercial rooftop VRF and chiller plant inspection by Keralam Aircon"
                className="h-72 w-full rounded-xl object-cover sm:h-96"
              />
              <div className="mt-2 grid grid-cols-3 gap-2">
                <img
                  src="/assets/hero/vrf-outdoor-hero.jpg"
                  alt="Haier VRF outdoor units cantilever installation"
                  className="h-24 w-full rounded-lg object-cover"
                />
                <img
                  src="/assets/hero/robotic-duct-hero.png"
                  alt="Robotic HVAC duct inspection crawler"
                  className="h-24 w-full rounded-lg object-cover"
                />
                <img
                  src="/assets/products/cassette-ac-ceiling.webp"
                  alt="In-ceiling 4-way cassette commercial air conditioning"
                  className="h-24 w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Company Introduction */}
      <section className="section-padding bg-white">
        <div className="container-corporate grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              About Keralam Aircon
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy sm:text-4xl">
              Your Trusted Partner in Complete HVAC Solutions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {COMPANY_CONFIG.name} unites multi-brand HVAC product supply and precision air
              conditioning engineering with specialized robotic duct inspection and industrial
              cleaning capabilities. From residential villas to multi-specialty hospitals and IT
              parks, we keep climate systems efficient, hygienic, and dependable.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                'HVAC Products',
                'Residential AC Solutions',
                'Commercial HVAC Solutions',
                'Industrial Cleaning',
                'Robotic Inspection',
                'HVAC Maintenance',
                'Technical Services',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-brand-light/70 px-3 py-2 text-xs font-semibold text-brand-navy"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-7">
              <Link to="/about/" className="btn-secondary">
                <span>Learn More About Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="/assets/hvac/vrf-refrigerant-rooftop-piping.jpg"
              alt="VRF refrigerant copper piping installation"
              loading="lazy"
              className="h-64 w-full rounded-2xl object-cover shadow-card"
            />
            <img
              src="/assets/services/robotic_duct_cleaning_crawler.jpg"
              alt="Robotic duct cleaning and CCTV inspection system"
              loading="lazy"
              className="mt-8 h-64 w-full rounded-2xl object-cover shadow-card"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Business Divisions */}
      <section className="section-padding bg-brand-light">
        <div className="container-corporate">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              Integrated Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy sm:text-4xl">
              Three Specialized Business Divisions
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              {
                title: 'HVAC & Air Conditioning Solutions',
                desc: 'Residential and commercial air conditioning systems, multi-brand HVAC products, installation, repair, and structured maintenance.',
                image: '/assets/hvac/outdoor-units-installation-rack.jpg',
                link: '/hvac-solutions/',
                icon: Wind,
              },
              {
                title: 'Industrial HVAC Cleaning & Robotic Inspection',
                desc: 'Robotic duct inspection, HD CCTV verification, robotic and mechanical duct cleaning, and industrial HVAC hygiene.',
                image: '/assets/services/robotic_cctv_collage.webp',
                link: '/services/robotic-duct-cleaning/',
                icon: Cpu,
              },
              {
                title: 'Commercial & Industrial Engineering Services',
                desc: 'Pipeline cleaning, chilled water system flushing, AHU disinfection, kitchen exhaust degreasing, DG stack cleaning, and technical support.',
                image: '/assets/industrial/chiller_plant_room.webp',
                link: '/services/',
                icon: Wrench,
              },
            ].map((div) => {
              const Icon = div.icon;
              return (
                <Link
                  key={div.title}
                  to={div.link}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <div className="h-52 overflow-hidden">
                    <img
                      src={div.image}
                      alt={div.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-brand-blue">
                      <Icon className="h-5 w-5" />
                      <span className="text-xs font-bold uppercase tracking-wider">Division</span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-brand-navy group-hover:text-brand-blue">
                      {div.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{div.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                      Explore Division <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Our Core Services */}
      <section className="section-padding bg-white">
        <div className="container-corporate">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                What We Deliver
              </p>
              <h2 className="mt-2 text-3xl font-bold text-brand-navy sm:text-4xl">
                Our Core Services
              </h2>
            </div>
            <Link to="/services/" className="btn-secondary">
              View All Services
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((svc) => (
              <Link
                key={svc.title}
                to={svc.path}
                className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-blue hover:shadow-card"
              >
                <h3 className="text-base font-bold text-brand-navy group-hover:text-brand-blue">
                  {svc.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{svc.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: HVAC Products */}
      <section className="section-padding bg-brand-light">
        <div className="container-corporate">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Equipment Supply
              </p>
              <h2 className="mt-2 text-3xl font-bold text-brand-navy sm:text-4xl">
                HVAC Products &amp; Systems
              </h2>
            </div>
            <Link to="/products/" className="btn-primary">
              Browse Full Catalogue
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.slice(0, 9).map((cat) => (
              <Link
                key={cat.slug}
                to={`/product-category/${cat.slug}/`}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-blue hover:shadow-card"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-20 w-24 shrink-0 rounded-xl bg-brand-light object-cover"
                />
                <div>
                  <h3 className="text-base font-bold text-brand-navy group-hover:text-brand-blue">
                    {cat.shortName}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Industries We Serve */}
      <section className="section-padding bg-white">
        <div className="container-corporate">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              Sector Expertise
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy sm:text-4xl">
              Industries We Serve
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}/`}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-brand-blue hover:shadow-card"
              >
                <div className="h-36 overflow-hidden">
                  <img
                    src={ind.image}
                    alt={ind.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-brand-navy group-hover:text-brand-blue">
                    {ind.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">{ind.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Why Choose Keralam Aircon? */}
      <section className="section-padding bg-brand-navy text-white">
        <div className="container-corporate grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">
              Our Commitment
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Why Choose Keralam Aircon?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-sky-100">
              We combine engineering discipline, multi-brand HVAC sourcing, and specialized robotic
              cleaning equipment to deliver measurable reliability and cleaner indoor air.
            </p>
            <div className="mt-6">
              <Link to="/request-a-quote/" className="btn-accent">
                Speak With Our Engineers
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3.5"
              >
                <ShieldCheck className="h-5 w-5 shrink-0 text-brand-sky" />
                <span className="text-sm font-semibold text-white">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Featured Projects */}
      <section className="section-padding bg-brand-light">
        <div className="container-corporate">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Verified Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-bold text-brand-navy sm:text-4xl">
                Featured Projects &amp; Executions
              </h2>
            </div>
            <Link to="/projects/" className="btn-secondary">
              View All Projects
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 6).map((proj) => (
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
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    {proj.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-brand-navy group-hover:text-brand-blue">
                    {proj.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" /> {proj.industry}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {proj.location}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm text-slate-600">{proj.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
                    View Details <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: HVAC Brands */}
      <section className="section-padding bg-white">
        <div className="container-corporate">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
              Multi-Brand Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy">
              Leading HVAC Brands We Supply &amp; Service
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {HVAC_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-brand-light/50 p-4"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  loading="lazy"
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kerala Service Locations */}
      <section className="border-t border-slate-200 bg-brand-light py-12">
        <div className="container-corporate">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">Kerala Coverage</p>
              <h2 className="mt-1 text-2xl font-bold text-brand-navy">
                HVAC &amp; Robotic Duct Cleaning Across Kerala
              </h2>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {KERALA_CITIES.map((city) => (
              <Link
                key={city.slug}
                to={`/locations/${city.slug}/`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-3 text-center text-xs font-bold text-brand-navy shadow-sm transition hover:border-brand-blue hover:text-brand-blue"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                <span>{city.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Call to Action */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue py-16 text-white">
        <div className="container-corporate flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Looking for Reliable HVAC &amp; Industrial Cleaning Solutions?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              Schedule a site assessment, request a multi-brand HVAC quotation, or book a robotic
              CCTV duct inspection with our engineering team.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/request-a-quote/"
              className="rounded-lg bg-brand-green px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-brand-green/90"
            >
              Request a Quote
            </Link>
            <Link
              to="/contact/"
              className="rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Contact Our Experts
            </Link>
          </div>
        </div>
      </section>

      {/* Section 11: Latest Blogs */}
      <section className="section-padding bg-white">
        <div className="container-corporate">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Knowledge Centre
              </p>
              <h2 className="mt-2 text-3xl font-bold text-brand-navy sm:text-4xl">
                Latest HVAC &amp; Industrial Cleaning Articles
              </h2>
            </div>
            <Link to="/blog/" className="btn-secondary">
              Explore All Articles
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-card"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-brand-blue">{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {post.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-brand-navy group-hover:text-brand-blue">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
