import React from 'react';
import { X } from 'lucide-react';

interface InfoModalProps {
  topic: string | null;
  onClose: () => void;
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string }) => void;
}

const INFO_CONTENT: Record<string, { title: string; subtitle: string; body: string[]; ctaLabel: string; ctaAction: 'shop' | 'china' | 'playstore' }> = {
  'reseller-pk': {
    title: 'Markaz Reseller App — Earn from Home',
    subtitle: 'Zero investment · Zero inventory · Keep 100% of your profit margin',
    body: [
      'Choose from 150,000+ wholesale products from trusted Pakistani suppliers and China factory-direct sellers.',
      'Share product photos and details to WhatsApp, Facebook, or Instagram with your own custom profit margin added.',
      'Markaz packs, ships nationwide via TCS, Leopards, Trax & PostEx, collects Cash on Delivery, and transfers your profit directly to your JazzCash, EasyPaisa, or bank account.',
    ],
    ctaLabel: 'Download Markaz App on Play Store',
    ctaAction: 'playstore',
  },
  'dropshipping-portal': {
    title: 'Markaz Dropshipping Portal',
    subtitle: 'Built for Pakistani online store owners & social commerce sellers',
    body: [
      'Automate product sourcing, order tracking, and nationwide Cash on Delivery fulfillment from one web dashboard.',
      'Sync stock availability in real time and export catalog listings directly to your Shopify or WooCommerce storefront.',
      'Backed by 7-day customer return protection and automated profit payouts.',
    ],
    ctaLabel: 'Browse Dropship Catalog',
    ctaAction: 'shop',
  },
  'sell-on-shopify': {
    title: 'Sell Markaz Products on Shopify',
    subtitle: '1-click product export & automated COD fulfillment',
    body: [
      'Import winning local and China products into your Shopify store in minutes with clean images, descriptions, and wholesale pricing.',
      'When your customer places an order on Shopify, Markaz handles warehouse dispatch, courier delivery, and Cash on Delivery collection.',
    ],
    ctaLabel: 'Explore Winning Products',
    ctaAction: 'shop',
  },
  'sell-on-woocommerce': {
    title: 'Sell on WooCommerce with Markaz',
    subtitle: 'CSV & direct catalog sync for WordPress stores',
    body: [
      'Export structured product feeds tailored for WooCommerce stores across Pakistan.',
      'Eliminate upfront inventory costs while offering 3–5 day local delivery and 7-day returns.',
    ],
    ctaLabel: 'Browse Marketplace',
    ctaAction: 'shop',
  },
  'export-product-data': {
    title: 'Export Product Data',
    subtitle: 'Bulk product catalogs ready for e-commerce stores',
    body: [
      'Download clean product titles, SKU identifiers, variants, images, and wholesale pricing ready for Shopify, WooCommerce, or custom storefronts.',
    ],
    ctaLabel: 'Browse Products',
    ctaAction: 'shop',
  },
  about: {
    title: 'About Markaz',
    subtitle: "Pakistan's social commerce & online marketplace",
    body: [
      'Headquartered in Islamabad (Street No. 34, Sector G-9/1) with a US corporate office in Wilmington, Delaware, Markaz connects hundreds of thousands of shoppers and micro-entrepreneurs across Pakistan.',
      'We bring together vetted Pakistani manufacturers and factory-direct China suppliers with nationwide Cash on Delivery and 7-day buyer protection.',
    ],
    ctaLabel: 'Start Shopping on Markaz',
    ctaAction: 'shop',
  },
  blog: {
    title: 'Markaz Blog & Guides',
    subtitle: 'Guides on shopping from China, COD dropshipping & online earning',
    body: [
      '• How to order from China to Pakistan with Cash on Delivery — freight and customs handled to your door.',
      '• Starting an online reselling business in Pakistan with zero investment using WhatsApp & Instagram.',
      '• Why 7-day return protection builds buyer trust across Karachi, Lahore, Islamabad, and beyond.',
    ],
    ctaLabel: 'Explore Markaz China',
    ctaAction: 'china',
  },
  affiliate: {
    title: 'Markaz Affiliate Program',
    subtitle: 'Refer shoppers and resellers across Pakistan',
    body: [
      'Share Markaz deals and trending products with your audience and earn commissions on verified Cash on Delivery orders.',
    ],
    ctaLabel: 'Explore Trending Products',
    ctaAction: 'shop',
  },
  'china-cod': {
    title: 'Order from China to Pakistan with COD',
    subtitle: 'Factory-direct pricing without international cards or customs hassle',
    body: [
      'Shop millions of factory-direct China products in PKR with Cash on Delivery — no credit card required.',
      'Markaz handles international air/sea freight, customs clearance, and last-mile delivery across Pakistan in roughly 10–17 days.',
    ],
    ctaLabel: 'Browse Markaz China',
    ctaAction: 'china',
  },
};

export const InfoModal: React.FC<InfoModalProps> = ({ topic, onClose, onOpenCatalog }) => {
  if (!topic) return null;

  const info = INFO_CONTENT[topic] || {
    title: 'Markaz Marketplace',
    subtitle: "Pakistan's online shopping & reselling platform",
    body: [
      'Millions of products at the best prices across fashion, beauty, electronics, home, kids, and accessories.',
      'Every order is backed by Cash on Delivery, a 7-day return window, and buyer protection across Pakistan.',
    ],
    ctaLabel: 'Browse All Products',
    ctaAction: 'shop' as const,
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[560px] rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#EAECF0] text-[#475467] hover:bg-[#F8FAFB]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="pr-8 text-[20px] font-extrabold text-[#070A56]">{info.title}</h2>
        <p className="mt-1 text-[13px] font-semibold text-[#02704D]">{info.subtitle}</p>

        <div className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-[#475467]">
          {info.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {info.ctaAction === 'playstore' ? (
            <a
              href="https://play.google.com/store/apps/details?id=com.markaz.app&hl=en"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="rounded-full bg-[#02BC87] px-6 py-2.5 text-[13.5px] font-extrabold text-[#070A56] hover:bg-[#02a779]"
            >
              {info.ctaLabel}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCatalog({ source: info.ctaAction === 'china' ? 'china' : 'all' });
              }}
              className="rounded-full bg-[#02BC87] px-6 py-2.5 text-[13.5px] font-extrabold text-[#070A56] hover:bg-[#02a779]"
            >
              {info.ctaLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#D0D5DD] px-5 py-2.5 text-[13px] font-semibold text-[#475467] hover:bg-[#F8FAFB]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
