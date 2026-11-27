import { useState, useEffect } from 'react';
import {
  CATEGORIES,
  OCCASIONS,
  MELA_SPONSORED_PRODUCTS,
  CHINA_TRENDING_PRODUCTS,
  FEATURED_PRODUCTS,
  FAQS,
  ProductItem,
} from './data/markazData';
import { STORE_GUIDE_PAGES, StoreGuideSlug } from './data/storeExportPagesData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCarousel } from './components/ProductCarousel';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CatalogView } from './components/CatalogView';
import { DropshippingPortalView } from './components/DropshippingPortalView';
import { ResellerPkView } from './components/ResellerPkView';
import { StoreGuidePageView } from './components/StoreGuidePageView';
import { ExportToolModal } from './components/ExportToolModal';
import { InfoModal } from './components/InfoModal';
import { AboutView } from './components/AboutView';
import { BlogView } from './components/BlogView';
import { AffiliateView } from './components/AffiliateView';
import { ShopView } from './components/ShopView';

type SubPage =
  | 'dropshipping'
  | 'reseller-pk'
  | 'sell-on-shopify'
  | 'sell-on-woocommerce'
  | 'export-product-data'
  | 'about'
  | 'blog-post'
  | 'affiliate'
  | 'shop';

type ViewMode = 'home' | 'catalog' | SubPage;

function getViewModeFromPath(pathname: string): ViewMode {
  if (pathname.startsWith('/dropshipping-portal')) return 'dropshipping';
  if (pathname.startsWith('/reseller-pk')) return 'reseller-pk';
  if (pathname.startsWith('/sell-on-shopify')) return 'sell-on-shopify';
  if (pathname.startsWith('/sell-on-woocommerce')) return 'sell-on-woocommerce';
  if (pathname.startsWith('/export-product-data')) return 'export-product-data';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/blog-post')) return 'blog-post';
  if (pathname.startsWith('/affiliate')) return 'affiliate';
  if (pathname.startsWith('/shop')) return 'shop';
  return 'home';
}

function getPathFromViewMode(mode: ViewMode): string {
  switch (mode) {
    case 'dropshipping':
      return '/dropshipping-portal';
    case 'reseller-pk':
      return '/reseller-pk';
    case 'sell-on-shopify':
      return '/sell-on-shopify';
    case 'sell-on-woocommerce':
      return '/sell-on-woocommerce';
    case 'export-product-data':
      return '/export-product-data';
    case 'about':
      return '/about';
    case 'blog-post':
      return '/blog-post';
    case 'affiliate':
      return '/affiliate';
    case 'shop':
      return '/shop';
    default:
      return '/';
  }
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    typeof window !== 'undefined' ? getViewModeFromPath(window.location.pathname) : 'home'
  );
  const [sourceFilter, setSourceFilter] = useState<'all' | 'pakistan' | 'china'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [infoTopic, setInfoTopic] = useState<string | null>(null);
  const [exportModalFormat, setExportModalFormat] = useState<'shopify' | 'woocommerce' | 'excel' | null>(null);

  const isUr = lang === 'ur';

  useEffect(() => {
    const handlePopState = () => {
      setViewMode(getViewModeFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (viewMode === 'dropshipping') {
      document.title = 'Markaz Dropshipping Portal — Sell More, Earn More';
    } else if (viewMode === 'reseller-pk') {
      document.title = 'Reseller App Pakistan — Start with Zero Investment – Markaz';
    } else if (
      viewMode === 'sell-on-shopify' ||
      viewMode === 'sell-on-woocommerce' ||
      viewMode === 'export-product-data'
    ) {
      document.title = STORE_GUIDE_PAGES[viewMode].pageTitle;
    } else if (viewMode === 'about') {
      document.title = 'About Us — Supercharging rails of E-commerce | Markaz';
    } else if (viewMode === 'blog-post') {
      document.title = 'Markaz Blog — Insights, Guides & Stories for Resellers';
    } else if (viewMode === 'affiliate') {
      document.title = 'Markaz Affiliate Program — Partner, Share & Earn';
    } else if (viewMode === 'shop') {
      document.title = 'Online Shopping in Pakistan — Cash on Delivery | Markaz Shop';
    } else {
      document.title = 'Online Shopping in Pakistan — Cash on Delivery | Markaz';
    }
  }, [viewMode]);

  const openCatalog = (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string; query?: string }) => {
    setSourceFilter(opts?.source ?? 'all');
    setCategoryFilter(opts?.category ?? '');
    setSearchQuery(opts?.query ?? '');
    setViewMode('catalog');
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPage = (page: SubPage) => {
    setViewMode(page);
    const targetPath = getPathFromViewMode(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    setViewMode('home');
    setSourceFilter('all');
    setCategoryFilter('');
    setSearchQuery('');
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="static-page min-h-screen flex flex-col">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ur' : 'en'))}
        onNavigateHome={navigateHome}
        onOpenCatalog={openCatalog}
        onOpenPage={openPage}
        onOpenInfo={(topic) => setInfoTopic(topic)}
      />

      <main className="flex-1">
        {viewMode === 'catalog' ? (
          <div className="bg-white text-[#101828]">
            <CatalogView
              sourceFilter={sourceFilter}
              categoryFilter={categoryFilter}
              query={searchQuery}
              onChangeFilter={(next) => {
                if (next.source !== undefined) setSourceFilter(next.source);
                if (next.category !== undefined) setCategoryFilter(next.category);
                if (next.query !== undefined) setSearchQuery(next.query);
              }}
              onBackHome={navigateHome}
              onSelectProduct={(p) => setSelectedProduct(p)}
            />
          </div>
        ) : viewMode === 'dropshipping' ? (
          <DropshippingPortalView
            onOpenCatalog={openCatalog}
            onOpenResellerPk={() => openPage('reseller-pk')}
            onOpenExportData={() => openPage('export-product-data')}
            onOpenInfo={(topic) => setInfoTopic(topic)}
          />
        ) : viewMode === 'reseller-pk' ? (
          <ResellerPkView
            onOpenCatalog={openCatalog}
            onOpenDropshipping={() => openPage('dropshipping')}
            onOpenInfo={(topic) => setInfoTopic(topic)}
          />
        ) : viewMode === 'sell-on-shopify' ||
          viewMode === 'sell-on-woocommerce' ||
          viewMode === 'export-product-data' ? (
          <StoreGuidePageView
            slug={viewMode as StoreGuideSlug}
            onNavigatePage={(target) => openPage(target)}
            onOpenCatalog={openCatalog}
            onOpenExportTool={(format) => setExportModalFormat(format)}
          />
        ) : viewMode === 'about' ? (
          <AboutView
            onNavigateHome={navigateHome}
            onOpenPage={openPage}
            onOpenCatalog={openCatalog}
          />
        ) : viewMode === 'blog-post' ? (
          <BlogView
            onNavigateHome={navigateHome}
            onOpenPage={openPage}
            onOpenCatalog={openCatalog}
          />
        ) : viewMode === 'affiliate' ? (
          <AffiliateView
            onNavigateHome={navigateHome}
            onOpenPage={openPage}
            onOpenCatalog={openCatalog}
          />
        ) : viewMode === 'shop' ? (
          <ShopView
            onSelectProduct={(p) => setSelectedProduct(p)}
            onOpenPage={openPage}
          />
        ) : (
          <div dir={isUr ? 'rtl' : 'ltr'} data-home-variant="control" className="home-copy bg-white text-[#101828]">
            <HeroSection
              lang={lang}
              onSearch={(q) => openCatalog({ query: q })}
              onOpenCatalog={openCatalog}
              onOpenDropshipping={() => openPage('dropshipping')}
              onOpenResellerPk={() => openPage('reseller-pk')}
            />

            <div className="mx-auto max-w-[1200px] px-5">
              {/* 4 Trust Cards */}
              <div className="grid grid-cols-2 auto-rows-fr gap-2.5 pt-5 md:grid-cols-4">
                <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
                  <span className="shrink-0 text-[#02704D]">
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="2" y="6" width="20" height="12" rx="2" />
                      <circle cx="12" cy="12" r="2.5" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <b className="block text-[14px] text-[#101828]">{isUr ? 'کیش آن ڈلیوری' : 'Cash on delivery'}</b>
                    <span className="text-[12.5px] text-[#667085]">{isUr ? 'پارسل ملنے پر ادائیگی' : 'Pay when it arrives'}</span>
                  </div>
                </div>

                <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
                  <span className="shrink-0 text-[#02704D]">
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
                      <circle cx="7" cy="18" r="1.6" />
                      <circle cx="17" cy="18" r="1.6" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <b className="block text-[14px] text-[#101828]">{isUr ? 'تیز ڈلیوری' : 'Fast delivery'}</b>
                    <span className="text-[12.5px] text-[#667085]">{isUr ? 'ملک بھر میں 3–5 دن' : '3–5 days nationwide'}</span>
                  </div>
                </div>

                <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
                  <span className="shrink-0 text-[#02704D]">
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                      <path d="M3 3v5h5" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <b className="block text-[14px] text-[#101828]">{isUr ? '7 دن میں واپسی' : '7-day returns'}</b>
                    <span className="text-[12.5px] text-[#667085]">{isUr ? 'خریدار کا تحفظ' : 'Buyer protection'}</span>
                  </div>
                </div>

                <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
                  <span className="shrink-0 text-[#02704D]">
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M3 21V8l5 3V8l5 3V8l5 3v10z" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <b className="block text-[14px] text-[#101828]">{isUr ? 'فیکٹری ریٹس' : 'Factory prices'}</b>
                    <span className="text-[12.5px] text-[#667085]">{isUr ? 'براہِ راست سورس سے' : 'Direct from source'}</span>
                  </div>
                </div>
              </div>

              {/* Shop by category */}
              <section aria-label="Shop by category" className="pt-6">
                <div className="mb-3 flex items-end justify-between">
                  <div>
                    <h2 className="text-[21px] font-extrabold tracking-tight text-[#070A56]">
                      {isUr ? 'کیٹیگری کے مطابق خریداری' : 'Shop by category'}
                    </h2>
                    <p className="text-[13.5px] text-[#667085]">
                      {isUr ? 'ہر کیٹیگری میں لاکھوں مصنوعات دریافت کریں' : 'Discover millions of products across every category'}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="See all: Shop by category"
                    onClick={() => openCatalog({ source: 'all' })}
                    className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
                  >
                    {isUr ? 'سب دیکھیں ←' : 'See all →'}
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-9">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      aria-label={`Shop ${cat.label}`}
                      onClick={() => openCatalog({ category: cat.slug })}
                      className="group text-center"
                    >
                      <span className="flex aspect-square items-center justify-center overflow-hidden rounded-full border border-[#EAECF0] bg-white transition-colors group-hover:border-[#02BC87]">
                        <img
                          src={cat.image}
                          alt={cat.label}
                          width={220}
                          height={308}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </span>
                      <span className="mt-1.5 block text-[11.5px] font-medium leading-tight text-[#475467]">
                        {isUr ? cat.urLabel : cat.label}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Shop by occasion */}
              <section aria-label="Shop by occasion" className="pt-6">
                <h2 className="text-[21px] font-extrabold tracking-tight text-[#070A56]">
                  {isUr ? 'موقع کے مطابق خریداری' : 'Shop by occasion'}
                </h2>
                <p className="mb-3 text-[13.5px] text-[#667085]">
                  {isUr ? 'اپنا انداز منتخب کریں — باقی ہم پر چھوڑ دیں' : "Pick a vibe — we'll do the curating"}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ.label}
                      type="button"
                      onClick={() => openCatalog({ category: occ.category })}
                      className={`inline-flex items-center rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-opacity hover:opacity-85 ${occ.bg} ${occ.text} ${occ.border}`}
                    >
                      {isUr ? occ.urLabel : occ.label}
                    </button>
                  ))}
                </div>
              </section>

              {/* 3 Product Carousels matching exact Markaz homepage order */}
              <div className="mt-2">
                <ProductCarousel
                  title={isUr ? 'مرکز میلہ اسپانسرڈ' : 'Markaz Mela Sponsored'}
                  items={MELA_SPONSORED_PRODUCTS}
                  onSeeAll={() => openCatalog({ source: 'pakistan' })}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                />

                <ProductCarousel
                  title={isUr ? 'چین سے براہِ راست ٹرینڈنگ مصنوعات' : 'Trending Products — direct from China'}
                  items={CHINA_TRENDING_PRODUCTS}
                  onSeeAll={() => openCatalog({ source: 'china' })}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                />

                <ProductCarousel
                  title={isUr ? 'مرکز فیچرڈ' : 'Markaz Featured'}
                  items={FEATURED_PRODUCTS}
                  onSeeAll={() => openCatalog({ source: 'all' })}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                />
              </div>

              {/* Earn Banner */}
              <section className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[#EAECF0] bg-gradient-to-r from-[#F6FAF8] to-white px-5 py-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#02704D]">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <b className="text-[15px] text-[#070A56]">
                    {isUr ? 'کمانا چاہتے ہیں؟ مرکز کے ساتھ ری سیل اور ڈراپ شپنگ کریں' : 'Want to earn too? Resell & dropship with Markaz'}
                  </b>
                  <p className="text-[13px] text-[#667085]">
                    {isUr
                      ? 'مصنوعات شیئر کریں، اپنا منافع خود طے کریں اور گھر بیٹھے کمائیں — بغیر سرمایہ کاری، بغیر اسٹاک۔'
                      : 'Share products, set your own margin and earn from home — no investment, no inventory.'}
                  </p>
                </div>
                <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 md:ml-auto md:w-auto">
                  <button
                    type="button"
                    data-exp-cta="earn_resell"
                    onClick={() => openPage('reseller-pk')}
                    className="rounded-full bg-[#070A56] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#10206E]"
                  >
                    {isUr ? 'ری سیلنگ شروع کریں' : 'Start reselling'}
                  </button>
                  <button
                    type="button"
                    data-exp-cta="earn_dropship"
                    onClick={() => openPage('dropshipping')}
                    className="text-[13px] font-semibold text-[#02704D] hover:underline"
                  >
                    {isUr ? 'ڈراپ شپنگ پورٹل ←' : 'Dropshipping portal →'}
                  </button>
                </div>
              </section>
            </div>

            {/* SEO & FAQ Section */}
            <section className="mt-8 border-t border-[#EAECF0] bg-[#F6FAF8]">
              <div className="mx-auto max-w-[1200px] px-5 py-8">
                <h2 className="text-[19px] font-extrabold text-[#070A56]">
                  {isUr ? 'پاکستان میں آن لائن شاپنگ، اب نہایت آسان' : 'Online shopping in Pakistan, made simple'}
                </h2>
                <p className="mt-3 max-w-[92ch] text-[13.5px] leading-[1.7] text-[#475467]">
                  Markaz is one of Pakistan&apos;s largest online shopping platforms — millions of products at the best prices across fashion, beauty, electronics, home, kids and accessories. Shop trusted Pakistani sellers with fast nationwide delivery, or buy factory-direct from China where Markaz handles freight and customs so your order arrives at your door. Every order is backed by cash on delivery, a 7-day return window and buyer protection across Karachi, Lahore, Islamabad, Faisalabad, Rawalpindi, Peshawar and beyond.
                </p>
                <p className="mt-2.5 max-w-[92ch] text-[13.5px] leading-[1.7] text-[#475467]">
                  Thousands of Pakistanis also earn with Markaz by reselling and dropshipping — sharing products to their network, setting their own margin and earning from home with no upfront investment.
                </p>

                <h2 className="mt-6 text-[18px] font-extrabold text-[#070A56]">
                  {isUr ? 'اکثر پوچھے جانے والے سوالات' : 'Frequently asked questions'}
                </h2>
                <div className="mt-3 grid gap-x-8 md:grid-cols-2">
                  {FAQS.map((faq) => (
                    <details
                      key={faq.question}
                      open={faq.defaultOpen}
                      className="group border-b border-[#EAECF0] py-1.5"
                    >
                      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                        <h3 className="m-0 text-[14px] font-bold leading-[1.35] text-[#070A56]">
                          {faq.question}
                        </h3>
                        <svg
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          className="shrink-0 text-[#667085] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </summary>
                      <p className="m-0 pb-2.5 text-[13px] leading-relaxed text-[#475467]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>

                <p className="mt-5 text-[13px] text-[#667085]">
                  Explore:{' '}
                  <span>
                    <button
                      type="button"
                      onClick={() => openCatalog({ source: 'china' })}
                      className="font-medium text-[#02704D] hover:underline"
                    >
                      Markaz China
                    </button>{' '}
                    ·{' '}
                  </span>
                  <span>
                    <button
                      type="button"
                      onClick={() => openCatalog({ source: 'all' })}
                      className="font-medium text-[#02704D] hover:underline"
                    >
                      Today&apos;s deals
                    </button>{' '}
                    ·{' '}
                  </span>
                  <span>
                    <button
                      type="button"
                      onClick={() => openPage('dropshipping')}
                      className="font-medium text-[#02704D] hover:underline"
                    >
                      Dropshipping in Pakistan
                    </button>{' '}
                    ·{' '}
                  </span>
                  <span>
                    <button
                      type="button"
                      onClick={() => setInfoTopic('china-cod')}
                      className="font-medium text-[#02704D] hover:underline"
                    >
                      Order from China with COD
                    </button>
                  </span>
                </p>
              </div>
            </section>

            {/* Bottom Dark CTA Banner */}
            <section className="bg-[radial-gradient(120%_160%_at_50%_0%,#10206E_0%,#070A56_60%)] text-white">
              <div className="mx-auto max-w-[1200px] px-5 py-9 text-center md:py-11">
                <h2 className="text-[22px] font-extrabold tracking-tight md:text-[28px]">
                  {isUr ? 'مرکز پر خریداری شروع کریں' : 'Start shopping on Markaz'}
                </h2>
                <p className="mx-auto mt-2 max-w-[52ch] text-[14px] leading-relaxed text-white/80">
                  {isUr
                    ? 'لاکھوں مصنوعات بہترین قیمتوں پر — کیش آن ڈلیوری، 7 دن واپسی، کوئی کم از کم آرڈر نہیں۔'
                    : 'Millions of products at the best prices — cash on delivery, 7-day returns, no minimum order.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    data-exp-cta="cta_browse"
                    onClick={() => openCatalog({ source: 'all' })}
                    className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-7 py-3 text-[14px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779]"
                  >
                    {isUr ? 'تمام مصنوعات دیکھیں' : 'Browse all products'}
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-exp-cta="cta_china"
                    onClick={() => openCatalog({ source: 'china' })}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3 text-[14px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    {isUr ? 'چین سے خریداری' : 'Shop from China'}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <Footer
        onNavigateHome={navigateHome}
        onOpenCatalog={openCatalog}
        onOpenPage={openPage}
        onOpenInfo={(topic) => setInfoTopic(topic)}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <ExportToolModal
        isOpen={exportModalFormat !== null}
        defaultFormat={exportModalFormat ?? 'shopify'}
        onClose={() => setExportModalFormat(null)}
      />

      <InfoModal
        topic={infoTopic}
        onClose={() => setInfoTopic(null)}
        onOpenCatalog={openCatalog}
      />
    </div>
  );
}
