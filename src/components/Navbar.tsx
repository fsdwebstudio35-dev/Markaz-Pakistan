import React, { useState, useRef, useEffect } from 'react';

interface NavbarProps {
  lang: 'en' | 'ur';
  onToggleLang: () => void;
  onNavigateHome: () => void;
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string; query?: string }) => void;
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
  onOpenInfo: (topic: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onNavigateHome,
  onOpenCatalog,
  onOpenPage,
  onOpenInfo,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkAction = (cb: () => void) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    cb();
  };

  return (
    <nav className="static-navbar" role="banner">
      <div className="nav_container">
        <a
          className="brand on_mobile"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkAction(onNavigateHome);
          }}
        >
          <img
            alt="Markaz"
            width={120}
            height={32}
            decoding="async"
            referrerPolicy="no-referrer"
            className="markaz_logo"
            src="/static-pages/images/logo.png"
          />
        </a>

        <div className="nav_wrapper">
          <a
            className="brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkAction(onNavigateHome);
            }}
          >
            <img
              alt="Markaz"
              width={151}
              height={40}
              decoding="async"
              referrerPolicy="no-referrer"
              className="markaz_logo"
              src="/static-pages/images/logo.png"
            />
          </a>

          <div className={`nav-menu ${mobileMenuOpen ? 'nav-menu--open' : ''}`}>
            <div className="dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="dropdown_toggle"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <span className="text_label_md">{lang === 'ur' ? 'مصنوعات' : 'Products'}</span>
                <svg
                  className={`dropdown_icon ${dropdownOpen ? 'dropdown_icon--open' : ''}`}
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.5 5.25L7 8.75L10.5 5.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className={`dropdown_list ${dropdownOpen ? '' : 'dropdown_list--closed'}`}>
                <button
                  type="button"
                  className="nav_link dropdown_link"
                  onClick={() => handleLinkAction(() => onOpenPage('dropshipping'))}
                >
                  Dropshipping Portal
                </button>
                <button
                  type="button"
                  className="nav_link dropdown_link"
                  onClick={() => handleLinkAction(() => onOpenPage('reseller-pk'))}
                >
                  Reseller App
                </button>
                <button
                  type="button"
                  className="nav_link dropdown_link"
                  onClick={() => handleLinkAction(() => onOpenPage('sell-on-shopify'))}
                >
                  Sell on Shopify
                </button>
                <button
                  type="button"
                  className="nav_link dropdown_link"
                  onClick={() => handleLinkAction(() => onOpenPage('sell-on-woocommerce'))}
                >
                  Sell on WooCommerce
                </button>
                <button
                  type="button"
                  className="nav_link dropdown_link"
                  onClick={() => handleLinkAction(() => onOpenPage('export-product-data'))}
                >
                  Export product data
                </button>
              </div>
            </div>

            <button
              type="button"
              className="nav_link"
              onClick={() => handleLinkAction(() => onOpenPage('about'))}
            >
              {lang === 'ur' ? 'ہمارے بارے میں' : 'About Us'}
            </button>

            <button
              type="button"
              className="nav_link"
              onClick={() => handleLinkAction(() => onOpenPage('blog-post'))}
            >
              {lang === 'ur' ? 'بلاگ' : 'Blog'}
            </button>

            <a
              href="https://main.d3r609ax10f8t0.amplifyapp.com/signup"
              className="nav_link"
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              {lang === 'ur' ? 'سپلائر بنیں' : 'Become a Supplier'}
            </a>

            <button
              type="button"
              className="nav_link"
              onClick={() => handleLinkAction(() => onOpenPage('affiliate'))}
            >
              {lang === 'ur' ? 'ایفیلی ایٹ' : 'Affiliate'}
            </button>

            <button
              type="button"
              className="nav_link"
              onClick={() => handleLinkAction(() => onOpenPage('shop'))}
            >
              {lang === 'ur' ? 'ابھی خریدیں' : 'Shop Now'}
            </button>

            <div className="spacing_mobile" />

            <button
              type="button"
              aria-label={lang === 'ur' ? 'View website in English' : 'ویب سائٹ اردو میں دیکھیں'}
              onClick={() => handleLinkAction(onToggleLang)}
              className="items-center gap-1.5 rounded-full border border-[#E4E7EC] px-3 py-1.5 text-[13px] font-semibold text-[#070A56] transition-colors hover:border-[#02BC87] hover:text-[#02704D] mt-2 inline-flex min-[992px]:hidden"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
              {lang === 'ur' ? 'English' : 'اردو'}
            </button>

            <a
              href="https://play.google.com/store/apps/details?id=com.markaz.app&hl=en"
              target="_blank"
              rel="nofollow noopener noreferrer"
              aria-label="Download Markaz on Google Play Store"
              className="markaz_primay_button on_mobile"
            >
              {lang === 'ur' ? 'ایپ ڈاؤن لوڈ کریں' : 'Download the App'}
            </a>
          </div>
        </div>

        <button
          type="button"
          className={`hamburger_wrapper ${mobileMenuOpen ? 'hamburger_wrapper--open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          <div className="hamburger_line up" />
          <div className="line_wrapper">
            <div className="hamburger_line" />
          </div>
          <div className="hamburger_line lower" />
        </button>

        <button
          type="button"
          aria-label={lang === 'ur' ? 'View website in English' : 'ویب سائٹ اردو میں دیکھیں'}
          onClick={onToggleLang}
          className="items-center gap-1.5 rounded-full border border-[#E4E7EC] px-3 py-1.5 text-[13px] font-semibold text-[#070A56] transition-colors hover:border-[#02BC87] hover:text-[#02704D] hidden min-[992px]:inline-flex whitespace-nowrap shrink-0"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
          {lang === 'ur' ? 'English' : 'اردو'}
        </button>

        <a
          href="https://play.google.com/store/apps/details?id=com.markaz.app&hl=en"
          target="_blank"
          rel="nofollow noopener noreferrer"
          aria-label="Download Markaz on Google Play Store"
          className="markaz_primay_button on_destop"
        >
          {lang === 'ur' ? 'ایپ ڈاؤن لوڈ کریں' : 'Download the App'}
        </a>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[998] bg-black/30 min-[992px]:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </nav>
  );
};
