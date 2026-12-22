import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, User, Share2 } from 'lucide-react';
import SeoHead from '@/components/common/SeoHead';
import { COMPANY_CONFIG } from '@/config/company';
import { getBlogBySlug, BLOG_POSTS } from '@/data/blog';
import NotFoundPage from '@/pages/NotFoundPage';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const related = BLOG_POSTS.filter((b) => b.slug !== post.slug).slice(0, 3);

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  }

  return (
    <>
      <SeoHead
        title={post.title}
        description={post.excerpt}
        image={post.image}
        type="article"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Blog', path: '/blog/' },
          { label: post.title, path: `/blog/${post.slug}/` },
        ]}
        schema={{
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          image: `${COMPANY_CONFIG.domain}${post.image}`,
          datePublished: post.publishedAt,
          author: {
            '@type': 'Organization',
            name: post.author || COMPANY_CONFIG.name,
          },
          publisher: {
            '@type': 'Organization',
            name: COMPANY_CONFIG.name,
            logo: {
              '@type': 'ImageObject',
              url: `${COMPANY_CONFIG.domain}/assets/brand/keralam-aircon-logo.jpg`,
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${COMPANY_CONFIG.domain}/blog/${post.slug}/`,
          },
        }}
      />

      <article className="bg-white py-12">
        <div className="container-corporate max-w-4xl">
          <Link to="/blog/" className="text-xs font-semibold uppercase tracking-wider text-brand-blue hover:underline">
            ← Knowledge Centre
          </Link>
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-brand-blue">{post.category}</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5"><User className="h-4 w-4 text-brand-blue" /> {post.author}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4 text-brand-blue" /> {post.publishedAt}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-blue" /> {post.readingTime}</span>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-brand-navy hover:bg-brand-light"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
          </div>

          <img
            src={post.image}
            alt={post.title}
            className="mt-8 h-72 w-full rounded-2xl object-cover shadow-card sm:h-96"
          />

          <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
            <p className="font-medium text-brand-dark">{post.excerpt}</p>
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-brand-navy p-8 text-white">
            <h2 className="text-xl font-bold">Need expert advice on this topic?</h2>
            <p className="mt-2 text-sm text-sky-100">
              Speak with Keralam Aircon's engineering and industrial cleaning specialists for a site evaluation.
            </p>
            <Link to="/request-a-quote/" className="btn-accent mt-5">
              Request a Free Quote
            </Link>
          </div>
        </div>
      </article>

      <section className="section-padding bg-brand-light">
        <div className="container-corporate">
          <h2 className="text-2xl font-bold text-brand-navy">Related Articles</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/blog/${r.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-blue"
              >
                <span className="text-xs font-bold text-brand-blue">{r.category}</span>
                <h3 className="mt-1.5 text-base font-bold text-brand-navy">{r.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
