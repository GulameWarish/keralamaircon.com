import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { getProductBySlug, PRODUCTS } from '@/data/products';
import { getWhatsAppUrl } from '@/config/company';
import ProductEnquiryForm from '@/components/forms/ProductEnquiryForm';
import NotFoundPage from '@/pages/NotFoundPage';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return <NotFoundPage />;
  }

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && (p.categorySlug === product.categorySlug || p.brand === product.brand)
  ).slice(0, 3);

  return (
    <>
      <SeoHead
        title={product.name}
        description={product.shortDescription}
        image={product.image}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Products', path: '/products/' },
          { label: product.categoryName, path: `/product-category/${product.categorySlug}/` },
          { label: product.name, path: `/products/${product.slug}/` },
        ]}
        schema={{
          '@type': 'Service',
          name: `${product.name} Supply & Installation`,
          serviceType: product.categoryName,
          description: product.description,
          provider: {
            '@type': 'Organization',
            name: 'Keralam Aircon India Private Limited',
          },
          areaServed: 'Kerala, India',
        }}
      />

      <section className="bg-brand-light py-12">
        <div className="container-corporate">
          <nav className="mb-6 text-xs font-medium text-slate-500">
            <Link to="/products/" className="hover:text-brand-blue">Products</Link>
            <span className="mx-2">/</span>
            <Link to={`/product-category/${product.categorySlug}/`} className="hover:text-brand-blue">
              {product.categoryName}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-brand-navy">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Images & Specs */}
            <div className="space-y-8 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-80 w-full rounded-xl object-cover sm:h-96"
                />
                {product.gallery?.length > 1 && (
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {product.gallery.map((img, i) => (
                      <img
                        key={img}
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        loading="lazy"
                        className="h-24 w-full rounded-lg border border-slate-200 object-cover"
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  {product.brand} · {product.model}
                </span>
                <h1 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                  {product.name}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{product.description}</p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl(`Hello Keralam Aircon, please share pricing & availability for ${product.name} (${product.model}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Product Enquiry</span>
                  </a>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-brand-navy">Technical Specifications</h2>
                <dl className="mt-4 divide-y divide-slate-100">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-3 gap-4 py-3 text-sm">
                      <dt className="font-semibold text-brand-dark">{spec.label}</dt>
                      <dd className="col-span-2 text-slate-600">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Features & Applications */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-brand-navy">Key Features</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-brand-navy">Applications</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span key={app} className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-navy">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Enquiry Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <ProductEnquiryForm
                  defaultCategory={product.categoryName}
                  defaultBrand={product.brand === 'Multi-Brand' || product.brand === 'Multi-Brand Engineered' ? '' : product.brand}
                  defaultModel={product.model}
                />
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-2xl font-bold text-brand-navy">Related HVAC Products</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/products/${rel.slug}/`}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-blue"
                  >
                    <img
                      src={rel.image}
                      alt={rel.name}
                      loading="lazy"
                      className="h-40 w-full rounded-xl object-cover"
                    />
                    <p className="mt-3 text-xs font-bold text-brand-blue">{rel.brand}</p>
                    <h3 className="mt-1 text-sm font-bold text-brand-navy">{rel.name}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
