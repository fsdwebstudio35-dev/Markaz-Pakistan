import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { STORE_GUIDE_PAGES, StoreGuideSlug } from '../data/storeExportPagesData';

interface StoreGuidePageViewProps {
  slug: StoreGuideSlug;
  onNavigatePage: (target: StoreGuideSlug) => void;
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string }) => void;
  onOpenExportTool: (format: 'shopify' | 'woocommerce' | 'excel') => void;
}

export const StoreGuidePageView: React.FC<StoreGuidePageViewProps> = ({
  slug,
  onNavigatePage,
  onOpenCatalog,
  onOpenExportTool,
}) => {
  const page = STORE_GUIDE_PAGES[slug];

  const scrollToSteps = () => {
    const el = document.getElementById('store-import-steps');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div dir="ltr" className="bg-[#FAF7F1] text-[#20243A]">
      {/* Dark Navy Radial Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white">
        <div className="mx-auto w-full max-w-[1100px] px-5 py-12 md:py-16">
          <span className="inline-flex items-center rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#D7FFB0]">
            {page.badge}
          </span>
          <h1 className="m-0 mt-4 max-w-[18ch] text-[30px] font-semibold leading-[1.12] tracking-tight md:text-[44px]">
            {page.heroTitle}
          </h1>
          <p className="m-0 mt-4 max-w-[62ch] text-[15px] leading-relaxed text-white/80 md:text-[17px]">
            {page.heroSubtitle}
          </p>

          <ul className="m-0 mt-6 grid list-none gap-2 p-0 sm:grid-cols-2">
            {page.heroBullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-[14px] text-white/90">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#02BC87]/20 text-[#8FF82E]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenExportTool(page.defaultExportFormat)}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#02BC87] px-7 text-[14.5px] font-semibold tracking-tight text-[#070A56] transition-colors hover:bg-[#02a779]"
            >
              Open the export tool
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={scrollToSteps}
              className="inline-flex h-12 items-center rounded-full border border-white/30 px-7 text-[14.5px] font-semibold tracking-tight text-white transition-colors hover:bg-white/10"
            >
              {page.secondaryCtaLabel}
            </button>
          </div>
        </div>
      </section>

      {/* 4 Numbered Steps */}
      <section id="store-import-steps" className="mx-auto w-full max-w-[1100px] px-5 py-12 md:py-16">
        <h2 className="m-0 text-[24px] font-semibold tracking-tight text-[#0B0F4D] md:text-[30px]">
          {page.stepsHeading}
        </h2>
        <p className="m-0 mt-1.5 text-[14.5px] text-[#5C6172]">{page.stepsSubtitle}</p>

        <ol className="m-0 mt-7 grid list-none gap-4 p-0 md:grid-cols-2">
          {page.steps.map((step) => (
            <li key={step.number} className="rounded-2xl border border-[#E7E3DA] bg-white p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#070A56] text-[13px] font-bold text-white">
                {step.number}
              </span>
              <h3 className="m-0 mt-3 text-[16px] font-semibold tracking-tight text-[#0B0F4D]">
                {step.title}
              </h3>
              <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#5C6172]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Dark Navy Callout Card */}
      <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
        <div className="rounded-3xl bg-[#070A56] p-6 text-white md:p-9">
          <h2 className="m-0 text-[22px] font-semibold tracking-tight md:text-[27px]">
            {page.calloutTitle}
          </h2>
          <p className="m-0 mt-3 max-w-[72ch] text-[14.5px] leading-relaxed text-white/85">
            {page.calloutBody}
          </p>
        </div>
      </section>

      {/* Store Setup / Data Assumptions + Amber Warning */}
      <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
        <h2 className="m-0 text-[24px] font-semibold tracking-tight text-[#0B0F4D] md:text-[30px]">
          {page.setupHeading}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {page.setupCards.map((card) => (
            <div key={card.title} className="rounded-2xl border border-[#E7E3DA] bg-white p-5">
              <h3 className="m-0 text-[15px] font-semibold tracking-tight text-[#0B0F4D]">
                {card.title}
              </h3>
              <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#5C6172]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-[#FBF3E1] p-5 text-[14px] leading-relaxed text-[#8A5A00]">
          <strong className="font-semibold">{page.limitsPrefix}</strong> {page.limitsBody}
        </div>
      </section>

      {/* Questions <dl> Grid */}
      <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
        <h2 className="m-0 text-[24px] font-semibold tracking-tight text-[#0B0F4D] md:text-[30px]">
          {page.faqHeading}
        </h2>
        <dl className="m-0 mt-6 grid gap-4 md:grid-cols-2">
          {page.faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-[#E7E3DA] bg-white p-5">
              <dt className="m-0 text-[15px] font-semibold tracking-tight text-[#0B0F4D]">
                {faq.question}
              </dt>
              <dd className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#5C6172]">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Related Links */}
      <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
        <h2 className="m-0 text-[18px] font-semibold tracking-tight text-[#0B0F4D] md:text-[22px]">
          {page.relatedHeading}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {page.relatedLinks.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => onNavigatePage(link.target)}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E7E3DA] bg-white px-5 py-4 text-left transition-colors hover:border-[#02BC87]"
            >
              <span className="text-[14.5px] font-semibold tracking-tight text-[#0B0F4D] group-hover:text-[#02704D]">
                {link.label}
              </span>
              <ArrowRight className="h-4 w-4 flex-shrink-0 text-[#02704D]" />
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Ready CTA Card */}
      <section className="mx-auto w-full max-w-[1100px] px-5 pb-16 md:pb-20">
        <div className="rounded-3xl border border-[#02BC87]/30 bg-white p-7 text-center md:p-10">
          <h2 className="m-0 text-[23px] font-semibold tracking-tight text-[#0B0F4D] md:text-[28px]">
            {page.bottomTitle}
          </h2>
          <p className="m-0 mx-auto mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-[#5C6172]">
            {page.bottomSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenExportTool(page.defaultExportFormat)}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#02BC87] px-7 text-[14.5px] font-semibold tracking-tight text-[#070A56] transition-colors hover:bg-[#02a779]"
            >
              Open the export tool
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenCatalog({ source: 'all' })}
              className="inline-flex h-12 items-center rounded-full border border-[#070A56]/25 px-7 text-[14.5px] font-semibold tracking-tight text-[#070A56] transition-colors hover:border-[#070A56]"
            >
              Browse products first
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
