import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, ArrowRight, MessageCircle } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { PRODUCT_CATEGORIES, PRODUCTS, getCategoryBySlug } from '@/data/products';
import { getWhatsAppUrl } from '@/config/company';

export default function ProductsPage() {
  const { slug } = useParams();
  const activeCategory = slug ? getCategoryBySlug(slug) : null;
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');

  const brands = useMemo(() => {
    const set = new Set(PRODUCTS.map((p) => p.brand));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory && p.categorySlug !== activeCategory.slug) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, selectedBrand, search]);

  return (
    <>
      <SeoHead
        title={activeCategory ? activeCategory.name : 'HVAC Products Catalogue'}
        description={
          activeCategory
            ? activeCategory.description
            : 'Explore multi-brand HVAC products from Keralam Aircon: Split, Cassette, Ductable & Tower AC, VRF/VRV systems, Chillers, AHUs, FCUs, and accessories.'
        }
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Products', path: '/products/' },
          ...(activeCategory ? [{ label: activeCategory.shortName, path: `/product-category/${activeCategory.slug}/` }] : []),
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">
            HVAC Equipment Catalogue
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {activeCategory ? activeCategory.name : 'HVAC Products & Equipment'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            {activeCategory
              ? activeCategory.description
              : 'Request project quotations and technical specifications for residential, commercial, and industrial HVAC equipment.'}
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            <Link
              to="/products/"
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                !activeCategory
                  ? 'bg-brand-navy text-white'
                  : 'border border-slate-200 bg-white text-brand-dark hover:border-brand-blue'
              }`}
            >
              All Categories
            </Link>
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/product-category/${cat.slug}/`}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory?.slug === cat.slug
                    ? 'bg-brand-navy text-white'
                    : 'border border-slate-200 bg-white text-brand-dark hover:border-brand-blue'
                }`}
              >
                {cat.shortName}
              </Link>
            ))}
          </div>

          {/* Search & Brand Filter */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by product name, brand, or model..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand-blue focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="brand-filter" className="text-xs font-semibold text-slate-600">
                Brand:
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-brand-navy">No matching products found.</p>
              <p className="mt-1 text-sm text-slate-600">
                Contact our engineering team for custom HVAC equipment sourcing and specifications.
              </p>
              <Link to="/request-a-quote/" className="btn-primary mt-5">
                Request Custom Quote
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:shadow-card-hover"
                >
                  <Link to={`/products/${prod.slug}/`} className="block h-56 overflow-hidden bg-slate-50 p-3">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-brand-blue">{prod.brand}</span>
                      <span className="rounded bg-brand-light px-2 py-0.5 font-medium text-brand-navy">
                        {prod.categoryName}
                      </span>
                    </div>
                    <Link to={`/products/${prod.slug}/`}>
                      <h2 className="mt-2 text-lg font-bold text-brand-navy hover:text-brand-blue">
                        {prod.name}
                      </h2>
                    </Link>
                    <p className="mt-1 text-xs font-medium text-slate-500">Model: {prod.model}</p>
                    <p className="mt-2 flex-1 text-sm text-slate-600">{prod.shortDescription}</p>

                    <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                      <Link to={`/products/${prod.slug}/`} className="btn-secondary flex-1 px-3 py-2 text-xs">
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={getWhatsAppUrl(`Hello Keralam Aircon, I would like a quote for ${prod.name} (${prod.model}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent px-3 py-2 text-xs"
                        title="Enquire on WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
