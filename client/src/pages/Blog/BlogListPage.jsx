import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/data/blog';

export default function BlogListPage() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      if (category !== 'All' && post.category !== category) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, search]);

  return (
    <>
      <SeoHead
        title="Blog & HVAC Knowledge Centre"
        description="Technical guides and insights on VRF/VRV air conditioning, robotic duct inspection, commercial kitchen exhaust cleaning, chilled water flushing, and indoor air quality."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Blog', path: '/blog/' },
        ]}
      />

      <section className="bg-brand-navy py-14 text-white">
        <div className="container-corporate">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sky">Knowledge Centre</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">HVAC &amp; Industrial Cleaning Insights</h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
            Engineering guides, maintenance checklists, and air-hygiene best practices from the Keralam Aircon team.
          </p>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? 'bg-brand-navy text-white'
                      : 'border border-slate-200 bg-white text-brand-dark hover:border-brand-blue'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand-blue focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-bold text-brand-blue">{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {post.readingTime}
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-brand-navy group-hover:text-brand-blue">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    Read Article <ArrowRight className="h-4 w-4" />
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
