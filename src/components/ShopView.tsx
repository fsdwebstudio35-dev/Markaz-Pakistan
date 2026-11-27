import React, { useState, useEffect, useMemo } from 'react';
import { SHOP_CATEGORIES, SHOP_CAROUSELS, SHOP_LIVE_PRODUCTS } from '../data/shopLiveData';
import { ALL_PRODUCTS, ProductItem } from '../data/markazData';
import { ProductCard } from './ProductCard';
import {
  Sparkles,
  ArrowRight,
  Search,
  ChevronLeft,
  ChevronRight,
  Camera,
  Heart,
  Banknote,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';

interface ShopViewProps {
  onSelectProduct: (product: ProductItem) => void;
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
}

const HERO_SLIDES = [
  {
    tag: 'Online shopping in Pakistan',
    headingStart: 'Everything you love,',
    headingHighlight: 'delivered.',
    sub: 'Fashion, beauty, home and more — cash on delivery, fast shipping, easy 7-day returns.',
    bg: '/home-banners/hero-delivery.jpg',
    mobilePos: 'center 45%',
  },
  {
    tag: "Pakistan's online marketplace",
    headingStart: 'Thousands of products, best',
    headingHighlight: 'prices.',
    sub: 'Shop trusted Pakistani sellers — cash on delivery and easy returns on every order.',
    bg: '/home-banners/hero-products.jpg',
    mobilePos: 'center 55%',
  },
  {
    tag: 'Shop or earn',
    headingStart: 'Buy for yourself — or resell and',
    headingHighlight: 'earn.',
    sub: "Millions shop on Markaz; thousands also resell. Start with just one — there's no minimum.",
    bg: '/home-banners/hero-shopper.jpg',
    mobilePos: 'center 40%',
  },
];

const OCCASIONS = [
  { label: 'Eid edit', category: 'Festive Collection', gradient: 'from-[#FFF7E6] to-[#FFEAD0]', text: 'text-[#7A4A07]' },
  { label: 'Wedding ready', category: 'Jewellery', gradient: 'from-[#FFE9EF] to-[#FFD3DD]', text: 'text-[#8A1A3C]' },
  { label: 'Daily wear', category: "Women's Stitched", gradient: 'from-[#F0F7FF] to-[#DDEBFF]', text: 'text-[#0B3A75]' },
  { label: 'Office looks', category: "Men's Stitched", gradient: 'from-[#F3F0FF] to-[#E5DEFF]', text: 'text-[#4A1FB8]' },
  { label: 'Glow-up', category: 'Cosmetics', gradient: 'from-[#FFF0F5] to-[#FCE7F3]', text: 'text-[#9D174D]' },
  { label: 'Gift mode', category: 'Perfumes', gradient: 'from-[#ECFDF5] to-[#D1FAE5]', text: 'text-[#065F46]' },
];

const SHOP_FAQS = [
  {
    q: 'What is Markaz and how does it work?',
    a: "Markaz is Pakistan's online marketplace — shop millions of products across fashion, beauty, electronics, home and more from thousands of trusted Pakistani sellers. Browse, place your order in Pakistani Rupees, and pay online or cash on delivery. Markaz handles seller payouts, shipping and buyer protection, so you only deal with one party no matter how many sellers your order touches.",
  },
  {
    q: 'Is cash on delivery available on Markaz?',
    a: 'Yes — cash on delivery (COD) is available on Markaz across every major Pakistani city including Karachi, Lahore, Faisalabad, Islamabad, Rawalpindi, Multan, Peshawar and Quetta. You pay in PKR only when the order arrives at your doorstep. No card, no advance payment, no separate seller verification required from your end.',
  },
  {
    q: 'How long does delivery take on Markaz?',
    a: 'Most orders are delivered within 3–5 business days from sellers based in Lahore, Karachi and Faisalabad. Same-city express options are available on selected products. Individual product pages show the live delivery estimate from the seller and the route — always check there for the most accurate window before checkout.',
  },
  {
    q: 'What is the return policy on Markaz orders?',
    a: "Markaz offers a 7-day return window from the day your order is delivered. If the product doesn't match the description, has a defect, or doesn't fit, request a return through your orders page and the seller will arrange a pickup. Refunds are processed back to your original payment method or as Markaz wallet credit, your choice.",
  },
  {
    q: 'Can I become a reseller on Markaz?',
    a: "Yes — alongside shopping for yourself, Markaz lets you resell and earn. Sign up to access reseller pricing, share-to-WhatsApp tools, a profit calculator on every product, and a single-shipment workflow when your customer places an order. There's no minimum order — start with a single item — and no upfront inventory, since you only buy what your customer has already paid for.",
  },
  {
    q: 'Do I need a business registration to sell on Markaz?',
    a: 'No business registration is required to start reselling on Markaz. You can sign up with a Pakistani mobile number, list products to your WhatsApp and social channels using the share tools, and start earning a margin on every order your customers place. Markaz handles the supplier transaction, shipping and customer support behind the scenes.',
  },
];

export const ShopView: React.FC<ShopViewProps> = ({
  onSelectProduct,
  onOpenPage,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'pakistan' | 'china'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  // Auto-advance hero banner
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Parse initial category from pathname on mount
  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/shop/home-page/')) {
      const rawCat = path.replace('/shop/home-page/', '');
      try {
        const decoded = decodeURIComponent(rawCat);
        const mainCat = decoded.split('/')[0];
        if (mainCat) {
          setSelectedCategory(mainCat);
        }
      } catch {
        // fallback
      }
    }
  }, []);

  const handleSelectCategory = (catName: string) => {
    const nextCat = selectedCategory.toLowerCase() === catName.toLowerCase() ? '' : catName;
    setSelectedCategory(nextCat);
    const targetPath = nextCat ? `/shop/home-page/${encodeURIComponent(nextCat)}` : '/shop';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  // Combined product pool: unique live shop products + catalog items
  const combinedProducts = useMemo(() => {
    const seenIds = new Set<string>();
    const list: ProductItem[] = [];

    // Prioritize rich authentic live shop products
    for (const p of SHOP_LIVE_PRODUCTS) {
      if (!seenIds.has(p.id)) {
        seenIds.add(p.id);
        list.push(p);
      }
    }
    // Add markazData products
    for (const p of ALL_PRODUCTS) {
      if (!seenIds.has(p.id)) {
        seenIds.add(p.id);
        list.push(p);
      }
    }
    return list;
  }, []);

  // Filtered products for active filters
  const filteredProducts = useMemo(() => {
    let result = combinedProducts.filter((p) => {
      if (sourceFilter !== 'all' && p.source !== sourceFilter) return false;
      if (selectedCategory && p.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.price.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.priceNum - b.priceNum);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.priceNum - a.priceNum);
    }

    return result;
  }, [combinedProducts, sourceFilter, selectedCategory, searchQuery, sortBy]);

  return (
    <div dir="ltr" className="min-h-screen bg-[#FAF6F0] text-[#101828]">
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6 lg:px-8 pt-2 md:pt-3">
        {/* Section 1: Hero Banner Rotator & Right Entrance Tiles */}
        <section aria-label="Featured stores">
          <div className="grid gap-2.5 md:gap-3 lg:gap-4 lg:grid-cols-[2fr_1fr] lg:rounded-3xl lg:overflow-hidden">
            {/* Left Hero Rotator */}
            <div className="relative overflow-hidden lg:rounded-none rounded-3xl text-white grain-overlay bg-[#0B2B22]">
              {HERO_SLIDES.map((slide, idx) => (
                <img
                  key={slide.bg}
                  src={slide.bg}
                  alt=""
                  draggable={false}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: slide.mobilePos }}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    activeSlide === idx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}

              {/* Gradient Overlays */}
              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(4,33,26,0.85) 0%, rgba(4,33,26,0.58) 38%, rgba(4,33,26,0.12) 68%, rgba(4,33,26,0) 100%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
                style={{
                  background: 'linear-gradient(0deg, rgba(4,33,26,0.55) 0%, rgba(4,33,26,0) 100%)',
                }}
              />

              {/* Slide Text Content */}
              <div className="relative aspect-[16/6] sm:aspect-[16/4.5] lg:aspect-[16/4.2]">
                <div className="relative w-full h-full flex flex-col justify-center px-5 sm:px-8 md:px-10 lg:px-12 py-4">
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/12 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[10px] md:text-[11px] font-medium text-white/95 mb-2 tracking-tight">
                    <Sparkles className="h-3 w-3 text-[#5EEAD4]" />
                    {HERO_SLIDES[activeSlide].tag}
                  </span>
                  <h1 className="m-0 text-white font-semibold tracking-tight text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] leading-[1.1] max-w-[20ch]">
                    {HERO_SLIDES[activeSlide].headingStart}{' '}
                    <span className="text-gradient-kinetic">{HERO_SLIDES[activeSlide].headingHighlight}</span>
                  </h1>
                  <p className="sr-only lg:not-sr-only lg:mt-2.5 lg:max-w-[44ch] lg:text-[14px] lg:font-light lg:leading-relaxed lg:text-white/80">
                    {HERO_SLIDES[activeSlide].sub}
                  </p>
                </div>

                {/* Dot Indicators */}
                <div className="absolute bottom-2.5 right-3 sm:right-6 md:right-8 lg:right-10 flex items-center gap-1 z-10">
                  {HERO_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Show message ${idx + 1}`}
                      className="inline-flex items-center justify-center h-6 w-6"
                    >
                      <span
                        className={`block h-1 rounded-full transition-all ${
                          activeSlide === idx ? 'w-6 bg-white/90' : 'w-1.5 bg-white/40'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side 2 Entrance Tiles */}
            <div className="grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-1 lg:grid-rows-2">
              {/* Pakistan Tile */}
              <div
                onClick={() => setSourceFilter('pakistan')}
                className={`relative overflow-hidden rounded-3xl lg:rounded-none ring-1 transition-all cursor-pointer ${
                  sourceFilter === 'pakistan'
                    ? 'ring-[#02BC87] ring-2 shadow-md'
                    : 'ring-[#02704D]/25 bg-[#F3F0E4]'
                }`}
              >
                <img
                  src="/home-banners/pakistan-entry.jpg"
                  alt=""
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-right"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-3/4 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(243,240,228,0.96) 45%, rgba(243,240,228,0) 100%)',
                  }}
                />
                <div className="relative aspect-[16/6] lg:aspect-auto lg:h-full flex flex-col justify-between p-3.5 md:p-4">
                  <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-[#02704D]/30 px-2 py-0.5 text-[10px] md:text-[11px] font-semibold text-[#02704D]">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#02BC87]" />
                    {sourceFilter === 'pakistan' ? 'Active Store' : "You're here"}
                  </span>
                  <p className="m-0 text-[#14532D] font-semibold tracking-tight leading-tight text-[13px] md:text-[18px]">
                    Shop from Pakistan
                  </p>
                </div>
              </div>

              {/* China Tile */}
              <div
                onClick={() => setSourceFilter('china')}
                className={`group relative overflow-hidden rounded-3xl lg:rounded-none ring-1 transition-all cursor-pointer bg-[#F9EFE2] hover:shadow-md ${
                  sourceFilter === 'china' ? 'ring-[#B42318] ring-2' : 'ring-black/5 hover:ring-[#B42318]/30'
                }`}
              >
                <img
                  src="/home-banners/china-entry.jpg"
                  alt=""
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-3/4 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(249,239,226,0.96) 45%, rgba(249,239,226,0) 100%)',
                  }}
                />
                <div className="relative aspect-[16/6] lg:aspect-auto lg:h-full flex flex-col justify-end p-3.5 md:p-4">
                  <p className="m-0 inline-flex items-center gap-1.5 text-[#7A271A] font-semibold tracking-tight leading-tight text-[13px] md:text-[18px]">
                    Shop from China
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#B42318] transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 31 Authentic Categories Strip */}
        <section className="mt-5 md:mt-7 rounded-3xl bg-white border border-[#EAECF0] px-4 sm:px-6 md:px-7 pt-6 pb-4 md:pt-8 md:pb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[17px] md:text-[20px] font-bold text-[#070A56] m-0">
              Browse by Category
            </h2>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => handleSelectCategory('')}
                className="text-[12.5px] font-semibold text-[#02704D] hover:underline"
              >
                Clear filter ({selectedCategory})
              </button>
            )}
          </div>

          <div className="grid grid-rows-2 grid-flow-col auto-cols-max gap-x-3 gap-y-3 md:gap-x-4 md:gap-y-4 overflow-x-auto no-scrollbar pb-2">
            {SHOP_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory.toLowerCase() === cat.name.toLowerCase();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.name)}
                  className={`flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-left transition-all ${
                    isSelected
                      ? 'border-[#02BC87] bg-[#E9F7F0] text-[#02704D] font-bold shadow-sm'
                      : 'border-[#EAECF0] bg-[#FAF8F5] text-[#344054] hover:border-[#02BC87] hover:bg-white'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    width={28}
                    height={28}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 rounded-full object-cover shrink-0"
                  />
                  <span className="text-[12.5px] whitespace-nowrap font-medium">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 3: Shop by Occasion */}
        <section aria-label="Shop by occasion" className="mt-7 md:mt-10">
          <div className="flex items-end justify-between gap-3 mb-3 md:mb-4">
            <h2 className="m-0 text-[18px] md:text-[22px] lg:text-[24px] font-semibold tracking-tight text-[#070A56] leading-snug">
              Shop by occasion
            </h2>
            <p className="m-0 hidden sm:block text-[12.5px] md:text-[13px] text-[#475467] shrink-0">
              Pick a vibe, we&apos;ll do the curating.
            </p>
          </div>

          <div className="overflow-x-auto no-scrollbar">
            <ul role="list" className="inline-flex flex-row gap-2.5 md:gap-3 items-stretch w-max sm:w-auto sm:flex-wrap m-0 p-0 list-none">
              {OCCASIONS.map((occ) => (
                <li key={occ.label} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(occ.category)}
                    className={`group inline-flex items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r ${occ.gradient} ${occ.text} px-3.5 py-2 md:px-4 md:py-2.5 text-[13px] md:text-[13.5px] font-semibold tracking-tight shadow-sm transition-transform hover:-translate-y-0.5`}
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/70">
                      {occ.label.includes('Wedding') ? (
                        <Heart className="h-3 w-3 text-[#8A1A3C]" />
                      ) : (
                        <Sparkles className="h-3 w-3" />
                      )}
                    </span>
                    {occ.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 4: Bento Collections */}
        <section aria-label="Featured collections" className="mt-8 md:mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[120px] md:auto-rows-[132px]">
            {/* Unstitched Suits Big Bento Tile */}
            <div
              onClick={() => handleSelectCategory("Women's Unstitched")}
              className="group relative col-span-2 row-span-3 overflow-hidden rounded-3xl text-white bg-[#375A4B] cursor-pointer"
            >
              <img
                src="/home-banners/bento-suits-1.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-[65%_20%]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-3/5 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(9,20,16,0.85) 0%, rgba(9,20,16,0.45) 40%, rgba(9,20,16,0) 100%)',
                }}
              />
              <div className="relative flex h-full flex-col justify-end p-6">
                <span className="mb-2 inline-flex items-center gap-1.5 self-start rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2.5 py-1 text-[10.5px] font-medium">
                  <Sparkles className="h-3 w-3" /> Editor&apos;s pick
                </span>
                <p className="m-0 text-[26px] md:text-[34px] font-semibold tracking-tight leading-[1.05] max-w-[12ch]">
                  Unstitched, <span className="text-gradient-kinetic">unmatched.</span>
                </p>
                <p className="m-0 mt-2 text-[13px] text-white/80 max-w-[30ch]">
                  Lawn, khaddar and chiffon from trusted sellers.
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8FF82E]">
                  Browse suits
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>

            {/* Cosmetics */}
            <div
              onClick={() => handleSelectCategory('Cosmetics')}
              className="group relative overflow-hidden rounded-3xl border border-[#EAECF0] bg-[#F7F5F1] hover:border-[#02BC87] transition-colors cursor-pointer"
            >
              <img
                src="/home-banners/cat-cosmetics.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative flex h-full flex-col justify-center p-4">
                <p className="m-0 text-[13px] md:text-[14px] font-semibold tracking-tight text-[#070A56] leading-tight">
                  Cosmetics
                </p>
                <span className="text-[11px] font-medium text-[#02704D]">Shop now</span>
              </div>
            </div>

            {/* Jewellery */}
            <div
              onClick={() => handleSelectCategory('Jewellery')}
              className="group relative overflow-hidden rounded-3xl border border-[#EAECF0] bg-[#F7F5F1] hover:border-[#02BC87] transition-colors cursor-pointer"
            >
              <img
                src="/home-banners/cat-jewellery.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative flex h-full flex-col justify-center p-4">
                <p className="m-0 text-[13px] md:text-[14px] font-semibold tracking-tight text-[#070A56] leading-tight">
                  Jewellery
                </p>
                <span className="text-[11px] font-medium text-[#02704D]">Shop now</span>
              </div>
            </div>

            {/* Shoes */}
            <div
              onClick={() => handleSelectCategory('Shoes')}
              className="group relative overflow-hidden rounded-3xl border border-[#EAECF0] bg-[#F7F5F1] hover:border-[#02BC87] transition-colors cursor-pointer"
            >
              <img
                src="/home-banners/cat-shoes.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative flex h-full flex-col justify-center p-4">
                <p className="m-0 text-[13px] md:text-[14px] font-semibold tracking-tight text-[#070A56] leading-tight">
                  Shoes
                </p>
                <span className="text-[11px] font-medium text-[#02704D]">Shop now</span>
              </div>
            </div>

            {/* Electronics */}
            <div
              onClick={() => handleSelectCategory('Electronics')}
              className="group relative overflow-hidden rounded-3xl border border-[#EAECF0] bg-[#F7F5F1] hover:border-[#02BC87] transition-colors cursor-pointer"
            >
              <img
                src="/home-banners/cat-electronics.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative flex h-full flex-col justify-center p-4">
                <p className="m-0 text-[13px] md:text-[14px] font-semibold tracking-tight text-[#070A56] leading-tight">
                  Electronics
                </p>
                <span className="text-[11px] font-medium text-[#02704D]">Shop now</span>
              </div>
            </div>

            {/* China Tile */}
            <div
              onClick={() => setSourceFilter('china')}
              className="group relative col-span-2 overflow-hidden rounded-3xl bg-[#EDF2EA] cursor-pointer"
            >
              <img
                src="/home-banners/china-tile-1.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-right"
              />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-2/3 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(250,250,248,0.85) 0%, rgba(250,250,248,0.35) 60%, rgba(250,250,248,0) 100%)',
                }}
              />
              <div className="relative flex h-full flex-col justify-center p-6 text-[#1D2939]">
                <p className="m-0 text-[17px] md:text-[19px] font-semibold tracking-tight">
                  Factory-direct from China
                </p>
                <p className="m-0 mt-0.5 text-[12.5px] text-[#1D2939]/75">
                  Buy just one — door-to-door across Pakistan.
                </p>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B42318]">
                  Explore Markaz China
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>

            {/* AI Visual Search Banner */}
            <div
              onClick={() => {
                const el = document.getElementById('shop-product-filter');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative col-span-2 md:col-span-4 overflow-hidden rounded-3xl text-white cursor-pointer"
              style={{
                background: 'linear-gradient(100deg, #0B0F3A 0%, #123B5C 60%, #02BC87 140%)',
              }}
            >
              <div className="relative flex h-full items-center justify-between p-6">
                <div>
                  <p className="m-0 text-[17px] md:text-[20px] font-semibold tracking-tight">
                    Snap it. <span className="text-gradient-kinetic">Find it.</span>
                  </p>
                  <p className="m-0 mt-1 text-[12.5px] text-white/75">
                    Explore millions of verified items with full cash-on-delivery buyer protection.
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                  <Camera className="h-5 w-5 text-[#8FF82E]" />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Filter Bar */}
        <section id="shop-product-filter" className="mt-10 rounded-2xl border border-[#EAECF0] bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-semibold text-[#070A56]">Origin:</span>
              {(['all', 'pakistan', 'china'] as const).map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSourceFilter(src)}
                  className={`rounded-full px-3.5 py-1 text-[12.5px] font-semibold transition-all ${
                    sourceFilter === src
                      ? 'bg-[#070A56] text-white shadow-sm'
                      : 'bg-[#F2F4F7] text-[#475467] hover:bg-[#EAECF0]'
                  }`}
                >
                  {src === 'all' ? 'All Stores' : src === 'pakistan' ? '🇵🇰 Pakistan' : '🇨🇳 China Direct'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter products..."
                  className="rounded-full border border-[#D0D5DD] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-[12.5px] outline-none focus:border-[#02BC87] focus:bg-white"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="rounded-full border border-[#D0D5DD] bg-white px-3 py-1.5 text-[12.5px] font-medium outline-none focus:border-[#02BC87]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </section>

        {/* Section 6: Curated Carousels (shown when no specific filter query is active) */}
        {!searchQuery && !selectedCategory && sourceFilter === 'all' && (
          <div className="mt-8 space-y-10">
            {SHOP_CAROUSELS.slice(0, 6).map((carousel) => (
              <section key={carousel.label} className="w-full">
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <h3 className="text-[19px] md:text-[22px] font-extrabold text-[#070A56] m-0">
                      {carousel.label}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('shop-product-filter');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-[13px] font-semibold text-[#02704D] hover:underline"
                  >
                    See all →
                  </button>
                </div>

                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-3">
                  {carousel.products.map((p) => (
                    <div key={p.id} className="w-[145px] sm:w-[195px] shrink-0">
                      <ProductCard
                        product={p}
                        onSelect={onSelectProduct}
                        fullWidth
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Section 7: Full Product Grid */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[19px] font-extrabold text-[#070A56] m-0">
              {selectedCategory
                ? `${selectedCategory} (${filteredProducts.length})`
                : searchQuery
                ? `Results for "${searchQuery}" (${filteredProducts.length})`
                : `All Verified Products (${filteredProducts.length})`}
            </h3>
            {(selectedCategory || searchQuery || sourceFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('');
                  setSearchQuery('');
                  setSourceFilter('all');
                }}
                className="text-[12.5px] font-semibold text-[#02704D] hover:underline"
              >
                Reset all filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#EAECF0] bg-white py-12 text-center">
              <p className="text-[15px] font-bold text-[#070A56]">No matching products found</p>
              <p className="mt-1 text-[13px] text-[#667085]">
                Try adjusting your search keywords or switching to &ldquo;All Stores&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  fullWidth
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 8: Built for Pakistan Navy Band */}
        <section aria-label="Why shop on Markaz" className="relative mt-14 overflow-hidden rounded-3xl bg-[radial-gradient(120%_160%_at_80%_-10%,#10206E_0%,#070A56_60%)] p-6 md:p-10 text-white">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-bold tracking-tight leading-none text-white opacity-[0.05] text-[18vw] md:text-[12vw]"
          >
            Markaz
          </span>

          <div className="relative">
            <span aria-hidden="true" className="mb-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#02BC87] to-[#5EEAD4]" />
            <h2 className="m-0 text-white text-[22px] md:text-[30px] font-semibold tracking-tight max-w-[24ch]">
              Built for Pakistan. <span className="text-gradient-kinetic">Trusted nationwide.</span>
            </h2>

            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md px-4 py-4 md:px-5">
                <Banknote className="h-5 w-5 text-[#5EEAD4]" />
                <p className="m-0 mt-2 text-[13px] md:text-[14px] font-semibold text-white tracking-tight">
                  Cash on delivery
                </p>
                <p className="m-0 mt-0.5 text-[11.5px] md:text-[12px] text-white/65 leading-snug">
                  Pay when it arrives — every city in Pakistan
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md px-4 py-4 md:px-5">
                <Truck className="h-5 w-5 text-[#5EEAD4]" />
                <p className="m-0 mt-2 text-[13px] md:text-[14px] font-semibold text-white tracking-tight">
                  Fast delivery
                </p>
                <p className="m-0 mt-0.5 text-[11.5px] md:text-[12px] text-white/65 leading-snug">
                  Nationwide in 3–5 business days
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md px-4 py-4 md:px-5">
                <RotateCcw className="h-5 w-5 text-[#5EEAD4]" />
                <p className="m-0 mt-2 text-[13px] md:text-[14px] font-semibold text-white tracking-tight">
                  7-day returns
                </p>
                <p className="m-0 mt-0.5 text-[11.5px] md:text-[12px] text-white/65 leading-snug">
                  Buyer protection on every order
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md px-4 py-4 md:px-5">
                <ShieldCheck className="h-5 w-5 text-[#5EEAD4]" />
                <p className="m-0 mt-2 text-[13px] md:text-[14px] font-semibold text-white tracking-tight">
                  Factory prices
                </p>
                <p className="m-0 mt-0.5 text-[11.5px] md:text-[12px] text-white/65 leading-snug">
                  Direct from manufacturers &amp; wholesalers
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 9: Shop FAQ */}
        <section aria-labelledby="shop-home-faq-heading" className="mt-12 rounded-3xl bg-white border border-[#EAECF0] px-5 sm:px-6 md:px-8 py-6 md:py-8 mb-16">
          <h2 id="shop-home-faq-heading" className="m-0 text-[20px] md:text-[24px] font-semibold tracking-tight text-[#070A56] leading-snug">
            Markaz — common questions
          </h2>
          <p className="m-0 mt-2 text-[13.5px] md:text-[14.5px] text-[#667085] leading-relaxed max-w-[64ch]">
            Everything Pakistani shoppers ask before their first Markaz order. Tap a question to expand.
          </p>

          <div className="mt-4 md:mt-5 divide-y divide-[#EAECF0]">
            {SHOP_FAQS.map((faq, idx) => (
              <details key={idx} className="group py-3 md:py-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-start justify-between gap-3 list-none">
                  <span className="text-[14.5px] md:text-[15.5px] font-medium text-[#070A56] group-open:text-[#02704D]">
                    {faq.q}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#98A2B3] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="m-0 mt-2.5 text-[13px] md:text-[13.5px] text-[#667085] leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
