import React from 'react';
import { ProductItem } from '../data/markazData';
import { ProductCard } from './ProductCard';

interface ProductCarouselProps {
  title: string;
  items: ProductItem[];
  onSeeAll: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({
  title,
  items,
  onSeeAll,
  onSelectProduct,
}) => {
  return (
    <section aria-label={title} dir="ltr" className="mt-6">
      <div className="mb-3 flex items-end justify-between gap-3">
        <h2 className="text-[18px] font-extrabold tracking-tight text-[#070A56] md:text-[21px]">
          {title}
        </h2>
        <button
          type="button"
          onClick={onSeeAll}
          aria-label={`See all: ${title}`}
          className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
        >
          See all →
        </button>
      </div>
      <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
        ))}
      </div>
    </section>
  );
};
