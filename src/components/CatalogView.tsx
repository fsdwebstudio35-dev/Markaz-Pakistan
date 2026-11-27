import React from 'react';
import { ALL_PRODUCTS, CATEGORIES, ProductItem } from '../data/markazData';
import { ProductCard } from './ProductCard';
import { ArrowLeft, Search } from 'lucide-react';

interface CatalogViewProps {
  sourceFilter: 'all' | 'pakistan' | 'china';
  categoryFilter: string;
  query: string;
  onChangeFilter: (next: { source?: 'all' | 'pakistan' | 'china'; category?: string; query?: string }) => void;
  onBackHome: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  sourceFilter,
  categoryFilter,
  query,
  onChangeFilter,
  onBackHome,
  onSelectProduct,
}) => {
  const filtered = ALL_PRODUCTS.filter((p) => {
    if (sourceFilter !== 'all' && p.source !== sourceFilter) return false;
    if (categoryFilter && p.category !== categoryFilter) return false;
    if (query) {
      const q = query.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const heading =
    sourceFilter === 'china'
      ? 'Markaz China — Factory-Direct Store'
      : categoryFilter
        ? categoryFilter
        : query
          ? `Results for "${query}"`
          : 'All Markaz Products';

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECF0] pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D5DD] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#070A56] hover:border-[#02BC87]"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </button>
          <div>
            <h1 className="text-[20px] font-extrabold text-[#070A56] md:text-[24px]">{heading}</h1>
            <p className="text-[12.5px] text-[#667085] tabular-nums">{filtered.length} products available with Cash on Delivery</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              type="search"
              value={query}
              onChange={(e) => onChangeFilter({ query: e.target.value })}
              placeholder="Filter products..."
              className="rounded-full border border-[#D0D5DD] bg-white py-1.5 pl-9 pr-3 text-[13px] outline-none focus:border-[#02BC87]"
            />
          </div>

          <div className="flex rounded-full border border-[#EAECF0] bg-[#F8FAFB] p-0.5 text-[12.5px] font-semibold">
            {(['all', 'pakistan', 'china'] as const).map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => onChangeFilter({ source: src })}
                className={`rounded-full px-3 py-1 transition-colors ${
                  sourceFilter === src
                    ? 'bg-[#070A56] text-white'
                    : 'text-[#475467] hover:text-[#070A56]'
                }`}
              >
                {src === 'all' ? 'All' : src === 'pakistan' ? '🇵🇰 Pakistan' : '🇨🇳 China'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category filter row */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChangeFilter({ category: '' })}
          className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
            categoryFilter === ''
              ? 'border-[#02BC87] bg-[#E9F7F0] text-[#02704D]'
              : 'border-[#E4E7EC] bg-white text-[#475467] hover:border-[#02BC87]'
          }`}
        >
          All categories
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => onChangeFilter({ category: cat.slug })}
            className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
              categoryFilter === cat.slug
                ? 'border-[#02BC87] bg-[#E9F7F0] text-[#02704D]'
                : 'border-[#E4E7EC] bg-white text-[#475467] hover:border-[#02BC87]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] py-12 text-center">
          <p className="text-[15px] font-bold text-[#070A56]">No matching products found</p>
          <p className="mt-1 text-[13px] text-[#667085]">Try clearing your search or switching between Pakistan and China stores.</p>
          <button
            type="button"
            onClick={() => onChangeFilter({ source: 'all', category: '', query: '' })}
            className="mt-4 rounded-full bg-[#02BC87] px-5 py-2 text-[13px] font-extrabold text-[#070A56]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              fullWidth
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};
