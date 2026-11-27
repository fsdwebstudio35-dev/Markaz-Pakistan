import React, { useState, useMemo } from 'react';
import { BLOG_CATEGORIES, BLOG_SECTIONS, BlogPostCard } from '../data/blogData';
import { Search, ArrowLeft, X, BookOpen, Clock, Calendar, Share2, Check } from 'lucide-react';

interface BlogViewProps {
  onNavigateHome: () => void;
  onOpenPage: (
    page:
      | 'dropshipping'
      | 'reseller-pk'
      | 'sell-on-shopify'
      | 'sell-on-woocommerce'
      | 'export-product-data'
      | 'about'
      | 'blog-post'
      | 'affiliate'
      | 'shop'
  ) => void;
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string }) => void;
}

export const BlogView: React.FC<BlogViewProps> = ({
  onOpenPage,
  onOpenCatalog,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<BlogPostCard | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Filter sections and posts based on active category and search
  const filteredSections = useMemo(() => {
    return BLOG_SECTIONS.map((sec) => {
      // If a category is selected and not 'all', check if section matches or posts match
      const matchingPosts = sec.posts.filter((post) => {
        const matchesCat =
          selectedCategory === 'all' ||
          post.category.toLowerCase() === selectedCategory.toLowerCase() ||
          sec.title.toLowerCase().includes(selectedCategory.toLowerCase());

        const matchesQuery =
          !searchQuery ||
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.category.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCat && matchesQuery;
      });

      return {
        ...sec,
        posts: matchingPosts,
      };
    }).filter((sec) => sec.posts.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalFilteredCount = useMemo(() => {
    return filteredSections.reduce((acc, s) => acc + s.posts.length, 0);
  }, [filteredSections]);

  const handleCopyShare = () => {
    if (typeof window !== 'undefined' && activeArticle) {
      navigator.clipboard?.writeText(window.location.origin + activeArticle.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div dir="ltr" className="min-h-screen bg-white text-[#101828]">
      {/* Header */}
      <header className="blog-listing__page-header">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#EAECF0] pb-6">
          <div>
            <h1 className="m-0 text-[28px] md:text-[36px] font-black tracking-tight text-[#070A56]">
              Markaz Blog
            </h1>
            <p className="m-0 mt-1.5 text-[14px] md:text-[15px] text-[#475467]">
              Dropshipping, business ideas and earning guides for Pakistan.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-[320px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, strategies..."
              className="w-full rounded-full border border-[#D0D5DD] bg-white py-2 pl-10 pr-4 text-[13px] outline-none transition-colors focus:border-[#02BC87] focus:ring-2 focus:ring-[#02BC87]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#98A2B3] hover:text-[#101828]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="blog-listing">
        {/* Category Pills Navigation */}
        <nav aria-label="Blog categories" className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`inline-flex items-center rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'border-[#02BC87] bg-[#E9F7F0] text-[#02704D] shadow-sm'
                : 'border-[#EAECF0] bg-white text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D]'
            }`}
          >
            All posts
            <span className="ml-1.5 text-[11.5px] opacity-75">400+</span>
          </button>

          {BLOG_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory.toLowerCase() === cat.name.toLowerCase();
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(isSelected ? 'all' : cat.name)}
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                  isSelected
                    ? 'border-[#02BC87] bg-[#E9F7F0] text-[#02704D] shadow-sm'
                    : 'border-[#EAECF0] bg-white text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D]'
                }`}
              >
                {cat.name}
                <span className="ml-1.5 text-[11.5px] text-[#98A2B3]">{cat.count}</span>
              </button>
            );
          })}
        </nav>

        {/* Filter State Note */}
        {(selectedCategory !== 'all' || searchQuery) && (
          <div className="mb-6 flex items-center justify-between rounded-xl bg-[#F8FAFB] border border-[#EAECF0] px-4 py-2.5">
            <span className="text-[13px] text-[#475467]">
              Showing <b className="text-[#070A56]">{totalFilteredCount}</b> articles
              {selectedCategory !== 'all' && <> in <b className="text-[#02704D]">{selectedCategory}</b></>}
              {searchQuery && <> matching &ldquo;{searchQuery}&rdquo;</>}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-[12.5px] font-semibold text-[#02704D] hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Sections or Empty State */}
        {filteredSections.length === 0 ? (
          <div className="rounded-3xl border border-[#EAECF0] bg-[#F8FAFB] py-16 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-[#98A2B3]" />
            <h3 className="mt-3 text-[17px] font-bold text-[#070A56]">No articles found</h3>
            <p className="mt-1 text-[13.5px] text-[#667085]">
              Try searching for different keywords or select another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#02BC87] px-6 py-2.5 text-[13px] font-extrabold text-[#070A56]"
            >
              Browse all guides
            </button>
          </div>
        ) : (
          filteredSections.map((sec) => (
            <section key={sec.title} className="blog-listing__section">
              <div className="flex items-baseline justify-between gap-3 mb-5">
                <h2 className="blog-listing__section-heading m-0 text-[22px] font-bold text-[#111111]">
                  {sec.title}
                </h2>
                {sec.moreLabel && selectedCategory === 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      const matchCat = BLOG_CATEGORIES.find(c => sec.title.toLowerCase().includes(c.name.toLowerCase()));
                      if (matchCat) setSelectedCategory(matchCat.name);
                    }}
                    className="text-[13px] font-semibold text-[#02704D] hover:underline"
                  >
                    {sec.moreLabel}
                  </button>
                )}
              </div>

              <div className="blog-listing__grid">
                {sec.posts.map((post) => (
                  <div
                    key={post.slug}
                    onClick={() => setActiveArticle(post)}
                    className="blog-listing__card group"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveArticle(post)}
                  >
                    <div className="blog-listing__card-img-wrap">
                      <img
                        src={post.image}
                        alt={post.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="blog-listing__card-img transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="blog-listing__card-body">
                      <div className="badges is-green">
                        <div className="text_label_md is_green">{post.category}</div>
                      </div>
                      <h3 className="blog-listing__card-title">{post.title}</h3>
                      <p className="blog-listing__card-summary">{post.summary}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <time className="text-[12px] text-[#98A2B3] flex items-center gap-1">
                          <Calendar className="h-3 w-3 inline" />
                          {post.date}
                        </time>
                        <span className="blog-listing__card-read group-hover:translate-x-0.5 transition-transform">
                          Read →
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Interactive Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-[800px] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#EAECF0] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="badges is-green">
                  <span className="text_label_md is_green">{activeArticle.category}</span>
                </span>
                <span className="text-[12.5px] text-[#667085] flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {activeArticle.date}
                </span>
                <span className="text-[12.5px] text-[#667085] hidden sm:flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  5 min read
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyShare}
                  aria-label="Share article"
                  className="rounded-full p-2 text-[#667085] hover:bg-[#F2F4F7] hover:text-[#070A56] transition-colors"
                >
                  {copiedLink ? <Check className="h-4 w-4 text-[#02704D]" /> : <Share2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close reader"
                  className="rounded-full p-2 text-[#667085] hover:bg-[#F2F4F7] hover:text-[#070A56] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <h1 className="text-[24px] font-black leading-tight text-[#070A56] md:text-[30px]">
                {activeArticle.title}
              </h1>

              <div className="my-5 overflow-hidden rounded-2xl border border-[#EAECF0] shadow-sm">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  width={800}
                  height={450}
                  referrerPolicy="no-referrer"
                  className="w-full object-cover max-h-[360px]"
                />
              </div>

              {/* Key Takeaways Card */}
              <div className="mb-6 rounded-2xl border border-[#CFF7D3] bg-[#F0FBF6] p-5">
                <h4 className="text-[14px] font-extrabold uppercase tracking-wide text-[#02542D]">
                  📌 Key Takeaway &amp; Summary
                </h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#101828]">
                  {activeArticle.summary}
                </p>
              </div>

              {/* Full Article Content */}
              <div className="prose max-w-none text-[15px] leading-relaxed text-[#344054] space-y-4">
                <p>
                  In Pakistan&apos;s rapidly evolving digital economy, understanding the core dynamics of{' '}
                  <strong className="text-[#070A56]">{activeArticle.category}</strong> is what sets successful sellers apart from casual dabblers. Whether you are running a WhatsApp broadcast group, marketing on TikTok and Instagram, or scaling a Shopify store, execution precision makes all the difference.
                </p>
                <h3 className="text-[18px] font-bold text-[#070A56] pt-2">
                  1. Understanding Customer Expectations in Pakistan
                </h3>
                <p>
                  Pakistani buyers value three fundamental assurances: cash on delivery (COD) availability, accurate unboxing transparency, and responsive seller communication. By sourcing certified wholesale products directly from Markaz suppliers, you guarantee factory prices while Markaz handles nationwide logistics with TCS, Leopards, and PostEx.
                </p>
                <h3 className="text-[18px] font-bold text-[#070A56] pt-2">
                  2. Practical Implementation Steps
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-[#475467]">
                  <li>
                    <strong>Product Selection:</strong> Focus on items with consistent repurchase frequency such as home essentials, cosmetics, and seasonal fashion.
                  </li>
                  <li>
                    <strong>Pricing Strategy:</strong> Markaz provides wholesale factory rates, allowing you to set a healthy 20% to 35% margin for yourself.
                  </li>
                  <li>
                    <strong>Order Fulfillment:</strong> Enter your customer&apos;s address in the Markaz app or dropshipping portal — Markaz ships under your business name and deposits profits directly to your bank account or wallet.
                  </li>
                </ul>
              </div>

              {/* Action Banner */}
              <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#070A56] to-[#10206E] p-6 text-white">
                <h4 className="text-[18px] font-extrabold">Ready to put this guide into practice?</h4>
                <p className="mt-1 text-[13.5px] text-[#C7CCEA]">
                  Start reselling or dropshipping with zero investment today on Markaz.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticle(null);
                      onOpenPage('dropshipping');
                    }}
                    className="rounded-full bg-[#02BC87] px-5 py-2.5 text-[13px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
                  >
                    Open Dropshipping Portal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticle(null);
                      onOpenPage('reseller-pk');
                    }}
                    className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    Start as Reseller
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticle(null);
                      onOpenCatalog({ source: 'all' });
                    }}
                    className="rounded-full border border-white/20 px-4 py-2.5 text-[13px] text-white/90 hover:text-white transition-colors"
                  >
                    Explore Products →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
