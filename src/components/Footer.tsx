import React from 'react';
import { POPULAR_SEARCHES } from '../data/markazData';

interface FooterProps {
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

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onOpenCatalog,
  onOpenPage,
  onOpenInfo,
}) => {
  return (
    <footer dir="ltr" className="border-t border-[#EAECF0] bg-[#F8FAFB] text-[#475467]">
      <div className="mx-auto max-w-[1200px] px-5 py-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] md:gap-9">
          <div className="col-span-2 md:col-span-1">
            <button
              type="button"
              aria-label="Markaz home"
              onClick={onNavigateHome}
              className="inline-block"
            >
              <img
                alt="Markaz"
                width={140}
                height={37}
                decoding="async"
                referrerPolicy="no-referrer"
                src="/static-pages/images/logo.png"
              />
            </button>
            <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-[#667085]">
              Pakistan&apos;s online marketplace — millions of products at the best prices, with cash on delivery and 7-day returns. Shop, or resell and earn from home.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                aria-label="Markaz on Facebook"
                href="https://www.facebook.com/Markazappnow"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path d="M13.1169 21.4044C17.623 20.4332 21 16.4254 21 11.6289C21 6.10605 16.5228 1.62891 11 1.62891C5.47715 1.62891 1 6.10605 1 11.6289C1 16.5745 4.59016 20.6816 9.30645 21.4861V15.1773H6.76613V11.7902H9.30645V9.24987C9.30645 7.37921 10.8229 5.86278 12.6935 5.86278H16.5645V8.4031H13.7621C13.4058 8.4031 13.1169 8.69197 13.1169 9.04826V11.7902H16.5645L15.6774 15.1773H13.1169V21.4044Z" />
                </svg>
              </a>
              <a
                aria-label="Markaz on Instagram"
                href="https://www.instagram.com/markaz_app"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.26168 12C7.26168 14.0646 8.93538 15.7383 11 15.7383C13.0646 15.7383 14.7383 14.0646 14.7383 12C14.7383 9.93538 13.0646 8.26168 11 8.26168C8.93538 8.26168 7.26168 9.93538 7.26168 12ZM11 6.76636C8.10954 6.76636 5.76636 9.10954 5.76636 12C5.76636 14.8905 8.10954 17.2336 11 17.2336C13.8905 17.2336 16.2336 14.8905 16.2336 12C16.2336 9.10954 13.8905 6.76636 11 6.76636Z"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.60748 2C3.51055 2 1 4.51055 1 7.60748V16.3925C1 19.4894 3.51055 22 6.60748 22H15.3925C18.4894 22 21 19.4894 21 16.3925V7.60748C21 4.51055 18.4894 2 15.3925 2H6.60748ZM11 15.7383C8.93538 15.7383 7.26168 14.0646 7.26168 12C7.26168 9.93538 8.93538 8.26168 11 8.26168C13.0646 8.26168 14.7383 9.93538 14.7383 12C14.7383 14.0646 13.0646 15.7383 11 15.7383ZM15.1121 6.71963C15.1121 7.3132 15.5933 7.79439 16.1869 7.79439C16.7805 7.79439 17.2617 7.3132 17.2617 6.71963C17.2617 6.12605 16.7805 5.64486 16.1869 5.64486C15.5933 5.64486 15.1121 6.12605 15.1121 6.71963Z"
                  />
                </svg>
              </a>
              <a
                aria-label="Markaz on LinkedIn"
                href="https://www.linkedin.com/company/markaz-tech"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path d="M5.54013 22.0016V8.50656H1.25294V22.0016H5.54013ZM3.39709 6.66293C4.89211 6.66293 5.82269 5.62667 5.82269 4.33169C5.79484 3.0075 4.89217 2 3.42546 2C1.95899 2 1 3.00752 1 4.33169C1 5.62673 1.93035 6.66293 3.36911 6.66293H3.39709ZM7.91632 22.0016H12.2035V14.4658C12.2035 14.0623 12.2314 13.6596 12.3446 13.3712C12.6548 12.5657 13.3602 11.7312 14.5453 11.7312C16.0974 11.7312 16.718 12.9685 16.718 14.7824V22.0016H21.0052V14.2641C21.0052 10.1187 18.8895 8.19049 16.069 8.19049C13.756 8.19049 12.7393 9.54326 12.1749 10.4648H12.2036V8.50699H7.91642C7.97265 9.77416 7.91632 22.0016 7.91632 22.0016Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">Shop</h3>
            {[
              { label: "Women's Unstitched", category: "Women's Unstitched" },
              { label: "Women's Stitched", category: "Women's Stitched" },
              { label: "Men's Stitched", category: "Men's Stitched" },
              { label: 'Cosmetics', category: 'Cosmetics' },
              { label: 'Electronics', category: 'Electronics' },
              { label: 'Jewellery', category: 'Jewellery' },
              { label: 'Kids Clothing', category: 'Kids Clothing' },
              { label: "Today's deals", category: undefined },
              { label: 'All categories', category: undefined, isShop: true },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.isShop) {
                    onOpenPage('shop');
                  } else {
                    onOpenCatalog({ category: item.category });
                  }
                }}
                className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">Shop from China</h3>
            <button
              type="button"
              onClick={() => onOpenCatalog({ source: 'china' })}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Browse Markaz China
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('china-cod')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Order from China (COD)
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('china-delivery')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              China delivery time
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('china-safe')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Is it safe to order?
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('china-factories')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Buy direct from factories
            </button>
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">Earn with Markaz</h3>
            {(
              [
                { label: 'Reselling app', page: 'reseller-pk' },
                { label: 'Dropshipping portal', page: 'dropshipping' },
                { label: 'Export to my store', page: 'export-product-data' },
                { label: 'Export to Shopify', page: 'sell-on-shopify' },
                { label: 'Export to WooCommerce', page: 'sell-on-woocommerce' },
                { label: 'Export product data', page: 'export-product-data' },
                { label: 'Dropshipping in Pakistan', page: 'dropshipping' },
                { label: 'Best dropshipping apps', page: 'dropshipping' },
                { label: 'Start with no investment', page: 'reseller-pk' },
              ] as const
            ).map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onOpenPage(item.page)}
                className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">Company</h3>
            <button
              type="button"
              onClick={() => onOpenPage('about')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              About Markaz
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('markaz-pc')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Markaz app for PC
            </button>
            <button
              type="button"
              onClick={() => onOpenPage('blog-post')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => onOpenPage('affiliate')}
              className="block py-1.5 text-left text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Affiliate program
            </button>
            <a
              href="https://main.d3r609ax10f8t0.amplifyapp.com/signup"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              Become a supplier
            </a>
          </div>
        </div>

        <div className="mt-9 border-t border-[#EAECF0] pt-6">
          <h3 className="mb-3 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
            Popular searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onOpenCatalog({ category: item.category })}
                className="rounded-full border border-[#E4E7EC] bg-white px-3 py-1.5 text-[12.5px] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-[#EAECF0] pt-6 text-[13px] text-[#667085] sm:grid-cols-2">
          <div>
            <p className="mb-1 font-semibold text-[#101828]">Pakistan office</p>
            <p>Street No. 34, Sector G-9/1, Islamabad, Pakistan</p>
            <p dir="ltr">+92 302 2222277 · hello@markaz.app</p>
          </div>
          <div>
            <p className="mb-1 font-semibold text-[#101828]">US office</p>
            <p>2810 North Church Street, Wilmington, DE, 19802</p>
            <p dir="ltr">+1 302 8303060 · hello@markaz.app</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EAECF0] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-5 py-5 sm:flex-row">
          <p className="text-[12.5px] text-[#667085]">
            © 2026 Markaz Inc. · Pakistan&apos;s online marketplace
          </p>
          <div className="flex items-center gap-5 text-[12.5px]">
            <button
              type="button"
              onClick={() => onOpenInfo('terms')}
              className="text-[#667085] hover:text-[#02704D]"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('privacy')}
              className="text-[#667085] hover:text-[#02704D]"
            >
              Privacy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
