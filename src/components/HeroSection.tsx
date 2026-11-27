import React, { useState } from 'react';
import { HERO_PARTICLES } from '../data/markazData';

interface HeroSectionProps {
  lang: 'en' | 'ur';
  onSearch: (query: string) => void;
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string; query?: string }) => void;
  onOpenDropshipping: () => void;
  onOpenResellerPk: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onSearch,
  onOpenCatalog,
  onOpenDropshipping,
  onOpenResellerPk,
}) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue.trim());
  };

  const isUr = lang === 'ur';

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white grain-overlay">
      {/* Geometric tile pattern */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3Ccircle cx='30' cy='30' r='14'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient gradient blobs */}
      <span aria-hidden="true" className="hero-blob-1 pointer-events-none absolute hidden md:block right-[4%] -top-16 h-72 w-72 rounded-full bg-[#A855F7] opacity-60 blur-[70px]" />
      <span aria-hidden="true" className="hero-blob-2 pointer-events-none absolute hidden md:block right-[20%] top-6 h-64 w-64 rounded-full bg-[#22D3EE] opacity-50 blur-[70px]" />
      <span aria-hidden="true" className="hero-blob-3 pointer-events-none absolute hidden md:block right-[2%] bottom-[-30px] h-72 w-72 rounded-full bg-[#02BC87] opacity-55 blur-[70px]" />
      <span aria-hidden="true" className="hero-blob-4 pointer-events-none absolute hidden md:block right-[24%] -bottom-12 h-60 w-60 rounded-full bg-[#FF5E9A] opacity-45 blur-[70px]" />

      {/* Animated particles */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
        {HERO_PARTICLES.map((styleVars, idx) => (
          <span
            key={idx}
            className="hero-particle"
            style={styleVars as React.CSSProperties}
          />
        ))}
      </span>

      <div className="relative mx-auto grid max-w-[1200px] items-start gap-5 px-5 py-5 md:grid-cols-[1.5fr_1fr] md:gap-7 md:py-5">
        <div>
          <span className="hero-rise mb-3 inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#D7FFB0]">
            {isUr
              ? '✦ کیش آن ڈلیوری · 7 دن کی واپسی · کوئی کم از کم آرڈر نہیں'
              : '✦ Cash on delivery · 7-day returns · No minimum order'}
          </span>

          <h1
            className="hero-rise-lcp text-[25px] font-extrabold leading-[1.1] tracking-tight md:max-w-[24ch] md:text-[34px]"
            style={{ '--rise-delay': '0.06s' } as React.CSSProperties}
          >
            {isUr
              ? 'آپ کی پسند کی ہر چیز، پورے پاکستان میں ڈلیوری'
              : 'Everything you love, delivered across Pakistan'}
          </h1>

          <p
            className="hero-rise mt-2 max-w-[44ch] text-[13.5px] leading-relaxed text-[#C7CCEA] md:text-[14.5px]"
            style={{ '--rise-delay': '0.12s' } as React.CSSProperties}
          >
            {isUr
              ? 'لاکھوں مصنوعات بہترین قیمتوں پر — قابلِ اعتماد مقامی سیلرز اور براہِ راست چین کی فیکٹریوں سے۔'
              : 'Millions of products at the best prices — from trusted local sellers and factory-direct from China.'}
          </p>

          <form
            data-exp-cta="search"
            style={{ '--rise-delay': '0.18s' } as React.CSSProperties}
            className="hero-rise mt-5 flex max-w-[560px] items-stretch overflow-hidden rounded-full border border-[#D0D5DD] bg-white"
            onSubmit={handleSubmit}
          >
            <span className="flex items-center pl-[18px] text-[#98A2B3]">
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              type="search"
              enterKeyHint="search"
              aria-label="Search products"
              placeholder={isUr ? 'مصنوعات، برانڈز اور کیٹیگریز تلاش کریں' : 'Find products, brands & categories'}
              className="min-w-0 flex-1 px-3 py-3.5 text-[16px] text-[#1D2939] outline-none placeholder:text-[#667085]"
              name="q"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <button
              type="submit"
              className="shrink-0 bg-[#02BC87] px-6 text-[15px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779]"
            >
              {isUr ? 'تلاش کریں' : 'Search'}
            </button>
          </form>

          <p className="mt-3 text-[12.5px] text-[#C7CCEA]">
            {isUr ? 'مقبول:' : 'Trending:'}{' '}
            <span>
              <button
                type="button"
                onClick={() => onOpenCatalog({ category: "Women's Unstitched" })}
                className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2 hover:text-[#02BC87]"
              >
                Lawn suits
              </button>{' '}
              ·{' '}
            </span>
            <span>
              <button
                type="button"
                onClick={() => onOpenCatalog({ category: 'Electronics' })}
                className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2 hover:text-[#02BC87]"
              >
                Wireless earbuds
              </button>{' '}
              ·{' '}
            </span>
            <span>
              <button
                type="button"
                onClick={() => onOpenCatalog({ category: 'Jewellery' })}
                className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2 hover:text-[#02BC87]"
              >
                Watches
              </button>{' '}
              ·{' '}
            </span>
            <span>
              <button
                type="button"
                onClick={() => onOpenCatalog({ source: 'china' })}
                className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2 hover:text-[#02BC87]"
              >
                Shop from China
              </button>
            </span>
          </p>

          <p className="mt-2.5 text-[12px] text-[#C7CCEA]">
            {isUr ? 'گھر بیٹھے کمانا چاہتے ہیں؟ ' : 'Want to earn from home? '}
            <button
              type="button"
              onClick={onOpenResellerPk}
              className="inline-block py-2 font-medium text-[#C7CCEA] underline decoration-white/25 underline-offset-2 hover:text-white"
            >
              {isUr ? 'ری سیل' : 'Resell'}
            </button>
            {isUr ? ' یا ' : ' or '}
            <button
              type="button"
              onClick={onOpenDropshipping}
              className="inline-block py-2 font-medium text-[#C7CCEA] underline decoration-white/25 underline-offset-2 hover:text-white"
            >
              {isUr ? 'ڈراپ شپنگ' : 'dropship'}
            </button>
            {isUr ? ' کریں مرکز کے ساتھ — بغیر کسی سرمایہ کاری کے۔' : ' with Markaz — no investment needed.'}
          </p>
        </div>

        {/* Right Hero Dual Store Cards */}
        <div
          className="hero-rise grid grid-cols-2 gap-3 md:flex md:flex-col"
          style={{ '--rise-delay': '0.24s' } as React.CSSProperties}
        >
          <button
            type="button"
            data-exp-cta="pk_door"
            onClick={() => onOpenCatalog({ source: 'pakistan' })}
            className="group relative flex flex-1 flex-col text-left overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(2,6,40,0.25)] backdrop-blur-xl transition hover:border-white/35 hover:bg-white/[0.16] md:p-4"
          >
            <div className="flex w-full items-start justify-between">
              <span className="text-[10.5px] font-semibold opacity-90 md:text-[11px]">🇵🇰 Pakistan</span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-90 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </div>
            <h2 className="mt-1.5 min-h-[2.4em] text-[15px] font-extrabold leading-tight sm:min-h-0 md:mt-2 md:text-[19px]">
              {isUr ? 'پاکستان سے خریداری' : 'Shop from Pakistan'}
            </h2>
            <p className="mt-1 hidden max-w-[30ch] text-[12.5px] leading-relaxed text-white/80 md:block">
              {isUr
                ? 'قابلِ اعتماد مقامی سیلرز، کیش آن ڈلیوری کے ساتھ تیز ترسیل۔'
                : 'Trusted local sellers, delivered fast with cash on delivery.'}
            </p>
            <div className="mt-auto md:pt-3">
              <div className="hidden flex-wrap gap-1.5 md:flex">
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                  150,000+ products
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                  Cash on delivery
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                  7-day returns
                </span>
              </div>
              <span className="hidden items-center gap-1.5 text-[12px] font-bold md:mt-2.5 md:inline-flex md:text-[13px]">
                {isUr ? 'پاکستان سے خریداری' : 'Shop from Pakistan'}
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </button>

          <button
            type="button"
            data-exp-cta="china_door"
            onClick={() => onOpenCatalog({ source: 'china' })}
            className="group relative flex flex-1 flex-col text-left overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(2,6,40,0.25)] backdrop-blur-xl transition hover:border-white/35 hover:bg-white/[0.16] md:p-4"
          >
            <div className="flex w-full items-start justify-between">
              <span className="text-[10.5px] font-semibold opacity-90 md:text-[11px]">🇨🇳 China</span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-90 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </div>
            <h2 className="mt-1.5 min-h-[2.4em] text-[15px] font-extrabold leading-tight sm:min-h-0 md:mt-2 md:text-[19px]">
              {isUr ? 'چین سے خریداری' : 'Shop from China'}
            </h2>
            <p className="mt-1 hidden max-w-[30ch] text-[12.5px] leading-relaxed text-white/80 md:block">
              {isUr
                ? 'فیکٹری ریٹ پر مصنوعات، فریٹ اور کسٹمز سمیت آپ کے دروازے تک۔'
                : 'Factory-direct prices, with freight and customs handled to your door.'}
            </p>
            <div className="mt-auto md:pt-3">
              <div className="hidden flex-wrap gap-1.5 md:flex">
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                  Millions of products
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                  Customs handled
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                  ~10–17 days
                </span>
              </div>
              <span className="hidden items-center gap-1.5 text-[12px] font-bold md:mt-2.5 md:inline-flex md:text-[13px]">
                {isUr ? 'چین اسٹور دیکھیں' : 'Explore China'}
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
