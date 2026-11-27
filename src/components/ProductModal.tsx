import React, { useState } from 'react';
import { ProductItem } from '../data/markazData';
import { X, CheckCircle2, Truck, RotateCcw, ShieldCheck } from 'lucide-react';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [qty, setQty] = useState(1);
  const [mode, setMode] = useState<'buy' | 'resell'>('buy');
  const [margin, setMargin] = useState(400);
  const [city, setCity] = useState('Lahore');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!product) return null;

  const subtotal = product.priceNum * qty;
  const deliveryFee = product.source === 'china' ? 250 : 120;
  const total = subtotal + deliveryFee + (mode === 'resell' ? margin * qty : 0);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !address.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#EAECF0] bg-white text-[#475467] hover:bg-[#F8FAFB]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-6 p-5 md:grid-cols-[1fr_1.15fr] md:p-7">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-xl border border-[#EAECF0] bg-[#F5F7FA]">
              <img
                src={product.image}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              {product.discount && (
                <span className="absolute left-3 top-3 rounded-full border border-[#FECDD3] bg-white/95 px-2.5 py-0.5 text-[12px] font-bold text-[#BE123C]">
                  {product.discount}
                </span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] text-[#475467]">
              <div className="rounded-lg border border-[#EAECF0] bg-[#F8FAFB] p-2">
                <Truck className="mx-auto mb-1 h-4 w-4 text-[#02704D]" />
                <span className="font-semibold text-[#101828]">
                  {product.source === 'china' ? '10–17 Days' : '3–5 Days'}
                </span>
              </div>
              <div className="rounded-lg border border-[#EAECF0] bg-[#F8FAFB] p-2">
                <RotateCcw className="mx-auto mb-1 h-4 w-4 text-[#02704D]" />
                <span className="font-semibold text-[#101828]">7-Day Return</span>
              </div>
              <div className="rounded-lg border border-[#EAECF0] bg-[#F8FAFB] p-2">
                <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-[#02704D]" />
                <span className="font-semibold text-[#101828]">COD Verified</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="text-[12px] font-semibold text-[#02704D]">
              {product.source === 'china' ? '🇨🇳 Markaz China Factory-Direct' : '🇵🇰 Markaz Pakistan'} · {product.category}
            </div>
            <h2 className="mt-1 text-[19px] font-extrabold leading-snug text-[#070A56]">
              {product.title}
            </h2>

            <div className="mt-2.5 flex items-baseline gap-2.5">
              <span className="text-[22px] font-extrabold text-[#070A56] tabular-nums">
                {product.price}
              </span>
              {product.oldPrice && (
                <span className="text-[14px] text-[#667085] line-through tabular-nums">
                  PKR {product.oldPrice}
                </span>
              )}
              {product.rating && (
                <span className="ml-auto text-[13px] font-semibold text-[#F59E0B]">★ {product.rating}</span>
              )}
              {product.sold && (
                <span className="ml-auto text-[12.5px] font-semibold text-[#667085]">{product.sold}</span>
              )}
            </div>

            <div className="mt-4 flex rounded-lg border border-[#EAECF0] bg-[#F8FAFB] p-1">
              <button
                type="button"
                onClick={() => setMode('buy')}
                className={`flex-1 rounded-md py-1.5 text-[13px] font-bold transition-colors ${
                  mode === 'buy' ? 'bg-white text-[#070A56] shadow-xs' : 'text-[#667085]'
                }`}
              >
                Buy for Yourself
              </button>
              <button
                type="button"
                onClick={() => setMode('resell')}
                className={`flex-1 rounded-md py-1.5 text-[13px] font-bold transition-colors ${
                  mode === 'resell' ? 'bg-white text-[#02704D] shadow-xs' : 'text-[#667085]'
                }`}
              >
                Resell &amp; Earn
              </button>
            </div>

            {submitted ? (
              <div className="mt-5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#02704D]" />
                <h3 className="mt-2 text-[16px] font-extrabold text-[#070A56]">
                  Cash on Delivery Order Placed
                </h3>
                <p className="mt-1 text-[13px] text-[#475467]">
                  Total COD amount: <strong className="tabular-nums">PKR {total.toLocaleString()}</strong> to {city}.
                  {mode === 'resell' && (
                    <span className="mt-1 block font-semibold text-[#02704D]">
                      Your reseller profit: PKR {(margin * qty).toLocaleString()}
                    </span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-4 rounded-full bg-[#070A56] px-6 py-2 text-[13px] font-bold text-white"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrder} className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#475467]">
                      Quantity
                    </label>
                    <div className="flex items-center rounded-lg border border-[#D0D5DD]">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="px-3 py-1.5 text-[14px] font-bold text-[#070A56]"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center text-[13px] font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        className="px-3 py-1.5 text-[14px] font-bold text-[#070A56]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#475467]">
                      City
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-lg border border-[#D0D5DD] bg-white px-2.5 py-2 text-[13px] text-[#101828]"
                    >
                      <option>Lahore</option>
                      <option>Karachi</option>
                      <option>Islamabad</option>
                      <option>Rawalpindi</option>
                      <option>Faisalabad</option>
                      <option>Peshawar</option>
                      <option>Multan</option>
                    </select>
                  </div>
                </div>

                {mode === 'resell' && (
                  <div className="rounded-lg border border-[#A7F3D0] bg-[#F6FAF8] p-3">
                    <div className="flex items-center justify-between text-[12px] font-semibold text-[#02704D]">
                      <span>Your Profit Margin (per item)</span>
                      <span className="font-extrabold tabular-nums">PKR {margin}</span>
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={2000}
                      step={50}
                      value={margin}
                      onChange={(e) => setMargin(Number(e.target.value))}
                      className="mt-2 w-full accent-[#02BC87]"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#475467]">
                    Mobile Number (WhatsApp / COD)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="03XX-XXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[13px] outline-none focus:border-[#02BC87]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#475467]">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="House #, Street, Sector / Town"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[13px] outline-none focus:border-[#02BC87]"
                  />
                </div>

                <div className="flex items-center justify-between border-t border-[#EAECF0] pt-3 text-[13px]">
                  <span className="text-[#475467]">
                    Total COD (incl. PKR {deliveryFee} delivery)
                  </span>
                  <span className="text-[16px] font-extrabold text-[#070A56] tabular-nums">
                    PKR {total.toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#02BC87] py-3 text-[14px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779]"
                >
                  {mode === 'resell' ? 'Place Reseller COD Order' : 'Order with Cash on Delivery'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
