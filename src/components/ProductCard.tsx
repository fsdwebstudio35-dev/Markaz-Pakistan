import React, { useState } from 'react';
import { ProductItem } from '../data/markazData';

interface ProductCardProps {
  product: ProductItem;
  onSelect: (product: ProductItem) => void;
  fullWidth?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, fullWidth = false }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className={`group flex text-left ${
        fullWidth ? 'w-full' : 'w-[150px] shrink-0 snap-start sm:w-[185px]'
      } flex-col overflow-hidden rounded-md border border-[#D0D5DD] bg-white transition-colors hover:border-[#27AE60]`}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#F5F7FA]">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#F5F7FA] p-3 text-center text-[11px] font-semibold text-[#667085]">
            {product.title}
          </div>
        )}
        {product.discount && (
          <span className="absolute left-2 top-2 rounded-full border border-[#FECDD3] bg-white/90 px-2 py-0.5 text-[10.5px] font-bold text-[#BE123C] backdrop-blur-sm">
            {product.discount}
          </span>
        )}
      </div>

      <div className="flex w-full flex-1 flex-col px-2.5 pb-2.5 pt-2">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[14.5px] font-extrabold tracking-tight text-[#070A56] tabular-nums">
            {product.price}
          </span>
          {product.oldPrice && (
            <span className="text-[11px] text-[#667085] line-through tabular-nums">
              {product.oldPrice}
            </span>
          )}
        </div>
        <p className="mt-1 line-clamp-2 min-h-[30px] text-[11.5px] leading-snug text-[#475467]">
          {product.title}
        </p>
        <div className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-[#667085]">
          {product.rating && <span className="font-semibold text-[#F59E0B]">★ {product.rating}</span>}
          {product.sold && <span>{product.sold}</span>}
        </div>
      </div>
    </button>
  );
};
