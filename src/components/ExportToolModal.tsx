import React, { useState, useMemo } from 'react';
import { X, Download, Check } from 'lucide-react';
import {
  MELA_SPONSORED_PRODUCTS,
  CHINA_TRENDING_PRODUCTS,
  FEATURED_PRODUCTS,
  ProductItem,
} from '../data/markazData';

interface ExportToolModalProps {
  isOpen: boolean;
  defaultFormat: 'shopify' | 'woocommerce' | 'excel';
  onClose: () => void;
}

const ALL_EXPORT_PRODUCTS: ProductItem[] = [
  ...MELA_SPONSORED_PRODUCTS,
  ...CHINA_TRENDING_PRODUCTS,
  ...FEATURED_PRODUCTS,
];

function escapeCsv(val: string | number): string {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export const ExportToolModal: React.FC<ExportToolModalProps> = ({
  isOpen,
  defaultFormat,
  onClose,
}) => {
  const [format, setFormat] = useState<'shopify' | 'woocommerce' | 'excel'>(defaultFormat);
  const [marginPkr, setMarginPkr] = useState<number>(350);
  const [vendorName, setVendorName] = useState<string>('My Store');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    ALL_EXPORT_PRODUCTS.slice(0, 6).map((p) => p.id)
  );
  const [downloadedMsg, setDownloadedMsg] = useState<string | null>(null);

  React.useEffect(() => {
    setFormat(defaultFormat);
    setDownloadedMsg(null);
  }, [defaultFormat, isOpen]);

  const selectedProducts = useMemo(
    () => ALL_EXPORT_PRODUCTS.filter((p) => selectedIds.includes(p.id)),
    [selectedIds]
  );

  if (!isOpen) return null;

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownload = () => {
    if (selectedProducts.length === 0) return;

    const rows: string[][] = [];
    if (format === 'shopify') {
      rows.push([
        'Handle',
        'Title',
        'Body (HTML)',
        'Vendor',
        'Type',
        'Tags',
        'Published',
        'Option1 Name',
        'Option1 Value',
        'Variant SKU',
        'Variant Price',
        'Image Src',
        'Status',
      ]);
      selectedProducts.forEach((p) => {
        const handle = `${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${p.id}`;
        const sellingPrice = p.price + marginPkr;
        const chinaNote =
          p.source === 'china'
            ? ' [Advance payment — ships from China in 10–17 days]'
            : '';
        rows.push([
          handle,
          p.title,
          `<p>${p.title} (${p.category})${chinaNote}</p>`,
          vendorName.trim(),
          p.category,
          `${p.category}, ${p.source === 'china' ? 'Markaz China' : 'Pakistan COD'}`,
          'FALSE',
          'Title',
          'Default Title',
          `MKZ-${p.id}-1`,
          String(sellingPrice),
          `${window.location.origin}${p.image}`,
          'draft',
        ]);
      });
    } else if (format === 'woocommerce') {
      rows.push([
        'Type',
        'SKU',
        'Name',
        'Published',
        'Short description',
        'Description',
        'In stock?',
        'Regular price',
        'Categories',
        'Images',
      ]);
      selectedProducts.forEach((p) => {
        const sellingPrice = p.price + marginPkr;
        const chinaNote =
          p.source === 'china'
            ? ' Advance payment required — delivery in 10–17 days.'
            : ' Cash on delivery across Pakistan.';
        rows.push([
          'simple',
          `MKZ-${p.id}-1`,
          p.title,
          '-1',
          `${p.category}.${chinaNote}`,
          `${p.title} — Category: ${p.category}.${chinaNote}`,
          '1',
          String(sellingPrice),
          p.category,
          `${window.location.origin}${p.image}`,
        ]);
      });
    } else {
      rows.push([
        'SKU',
        'Product Name',
        'Category',
        'Source',
        'Markaz Price (PKR)',
        'Your Selling Price (PKR)',
        'Profit Margin (PKR)',
        'Image URL',
        'Notes',
      ]);
      selectedProducts.forEach((p) => {
        const sellingPrice = p.price + marginPkr;
        rows.push([
          `MKZ-${p.id}-1`,
          p.title,
          p.category,
          p.source === 'china' ? 'China (Advance Payment)' : 'Pakistan (COD)',
          String(p.price),
          String(sellingPrice),
          String(marginPkr),
          `${window.location.origin}${p.image}`,
          p.source === 'china'
            ? 'Ships from China in 10–17 days (advance payment)'
            : 'Cash on delivery across Pakistan',
        ]);
      });
    }

    const csvContent = rows.map((r) => r.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `markaz-${format}-export.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedMsg(
      `Downloaded ${selectedProducts.length} product${selectedProducts.length === 1 ? '' : 's'} as ${
        format === 'shopify' ? 'Shopify CSV' : format === 'woocommerce' ? 'WooCommerce CSV' : 'Spreadsheet CSV'
      }.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-[740px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#EAECF0] px-6 py-4">
          <div>
            <h2 className="m-0 text-[20px] font-extrabold text-[#070A56]">
              Markaz Product Export Tool
            </h2>
            <p className="mt-0.5 text-[13px] text-[#475467]">
              Select products, set your margin in PKR, and download your store-ready file.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export tool"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EAECF0] text-[#475467] hover:bg-[#F8FAFB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Format Selector + Pricing Controls */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-[12px] font-bold uppercase tracking-wide text-[#070A56]">
                Export Format
              </label>
              <div className="flex rounded-lg border border-[#D0D5DD] p-1 bg-[#F8FAFB]">
                {(['shopify', 'woocommerce', 'excel'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => {
                      setFormat(fmt);
                      setDownloadedMsg(null);
                    }}
                    className={`flex-1 rounded-md px-2 py-1.5 text-[12px] font-bold transition-colors ${
                      format === fmt
                        ? 'bg-[#070A56] text-white'
                        : 'text-[#475467] hover:text-[#070A56]'
                    }`}
                  >
                    {fmt === 'shopify' ? 'Shopify' : fmt === 'woocommerce' ? 'Woo' : 'Excel CSV'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="export-margin-input"
                className="mb-1.5 block text-[12px] font-bold uppercase tracking-wide text-[#070A56]"
              >
                Your Margin (PKR)
              </label>
              <input
                id="export-margin-input"
                type="number"
                min={0}
                step={50}
                value={marginPkr}
                onChange={(e) => setMarginPkr(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[14px] font-semibold text-[#101828] outline-none focus:border-[#02BC87]"
              />
            </div>

            <div>
              <label
                htmlFor="export-vendor-input"
                className="mb-1.5 block text-[12px] font-bold uppercase tracking-wide text-[#070A56]"
              >
                Vendor / Store Name
              </label>
              <input
                id="export-vendor-input"
                type="text"
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                placeholder="Your brand name"
                className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[14px] text-[#101828] outline-none focus:border-[#02BC87]"
              />
            </div>
          </div>

          {/* Product Picker */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#070A56]">
                Selected products ({selectedProducts.length} / {ALL_EXPORT_PRODUCTS.length})
              </span>
              <div className="flex gap-3 text-[12px] font-semibold">
                <button
                  type="button"
                  onClick={() => setSelectedIds(ALL_EXPORT_PRODUCTS.map((p) => p.id))}
                  className="text-[#02704D] hover:underline"
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="text-[#667085] hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="grid max-h-[260px] gap-2 overflow-y-auto rounded-xl border border-[#EAECF0] p-2.5 sm:grid-cols-2">
              {ALL_EXPORT_PRODUCTS.map((p) => {
                const checked = selectedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleProduct(p.id)}
                    className={`flex items-center gap-3 rounded-lg border p-2 text-left transition-colors ${
                      checked
                        ? 'border-[#02BC87] bg-[#F6FAF8]'
                        : 'border-[#EAECF0] bg-white hover:bg-[#F8FAFB]'
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 shrink-0 rounded-md object-cover bg-[#F2F4F7]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-bold text-[#101828]">{p.title}</div>
                      <div className="text-[11.5px] text-[#667085] tabular-nums">
                        PKR {p.price.toLocaleString()} → Sell PKR {(p.price + marginPkr).toLocaleString()}
                      </div>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        checked
                          ? 'border-[#02BC87] bg-[#02BC87] text-[#070A56]'
                          : 'border-[#D0D5DD] bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {downloadedMsg && (
            <div className="rounded-xl border border-[#02BC87]/40 bg-[#E9F7F0] px-4 py-2.5 text-[13px] font-semibold text-[#02704D]">
              {downloadedMsg}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAECF0] bg-[#F8FAFB] px-6 py-4">
          <span className="text-[12px] text-[#667085]">
            SKU format: <code className="font-mono">MKZ-&#123;productId&#125;-1</code>
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#D0D5DD] bg-white px-5 py-2 text-[13px] font-semibold text-[#475467] hover:bg-[#F2F4F7]"
            >
              Close
            </button>
            <button
              type="button"
              disabled={selectedProducts.length === 0}
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-6 py-2 text-[13.5px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779] disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              Download{' '}
              {format === 'shopify'
                ? 'Shopify CSV'
                : format === 'woocommerce'
                  ? 'WooCommerce CSV'
                  : 'Excel CSV'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
