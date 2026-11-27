export type StoreGuideSlug = 'sell-on-shopify' | 'sell-on-woocommerce' | 'export-product-data';

export interface StoreGuidePageData {
  slug: StoreGuideSlug;
  pageTitle: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBullets: string[];
  secondaryCtaLabel: string;
  stepsHeading: string;
  stepsSubtitle: string;
  steps: { number: number; title: string; description: string }[];
  calloutTitle: string;
  calloutBody: string;
  setupHeading: string;
  setupCards: { title: string; description: string }[];
  limitsPrefix: string;
  limitsBody: string;
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  relatedHeading: string;
  relatedLinks: { label: string; target: StoreGuideSlug }[];
  bottomTitle: string;
  bottomSubtitle: string;
  defaultExportFormat: 'shopify' | 'woocommerce' | 'excel';
}

export const STORE_GUIDE_PAGES: Record<StoreGuideSlug, StoreGuidePageData> = {
  'sell-on-shopify': {
    slug: 'sell-on-shopify',
    pageTitle: 'Sell Markaz Products on Your Shopify Store – Markaz',
    badge: 'Free for every Markaz reseller',
    heroTitle: 'Sell Markaz products on your Shopify store',
    heroSubtitle:
      "Download a Shopify-ready CSV of the products you choose, at the prices you set. Shopify's own importer does the rest — images, variants and descriptions arrive with it. No app to install, no monthly fee, nothing to sync.",
    heroBullets: [
      "A real Shopify CSV — Products → Import and you're done",
      'Products arrive as drafts, so nothing goes live unreviewed',
      'Your prices, and your own brand in the Vendor field',
      'Markaz delivers across Pakistan, prepaid or cash on delivery',
    ],
    secondaryCtaLabel: 'Read the Shopify import guide',
    stepsHeading: 'From Markaz to your Shopify store',
    stepsSubtitle: 'Four steps. Choosing the products is the longest part.',
    steps: [
      {
        number: 1,
        title: 'Favourite what you want to sell',
        description:
          'Tap the heart on any Markaz product, Pakistan or China. Your favourites are the catalogue the export tool reads from.',
      },
      {
        number: 2,
        title: 'Set your prices',
        description:
          'Apply one margin across everything, or price products individually. You always see the full breakdown — Markaz price, delivery, COD fee, and your profit on each sale.',
      },
      {
        number: 3,
        title: 'Download the Shopify CSV',
        description:
          "One file shaped for Shopify's importer: product type and tags filled from Markaz categories, variants on their own rows, images attached.",
      },
      {
        number: 4,
        title: 'Products → Import',
        description:
          'Upload it in your Shopify admin and tick “Overwrite products with matching handles”. Everything lands as drafts for you to review and publish.',
      },
    ],
    calloutTitle: 'What Shopify does with the file',
    calloutBody:
      "Each product carries a handle built from its name and Markaz ID, and that handle is how Shopify recognises it. Import a fresh export later and Shopify updates those same products in place rather than creating duplicates — your published and unpublished choices survive while prices and stock refresh. Product type and tags arrive pre-filled from Markaz categories so collections and filters work immediately; for Shopify's own product-category field, accept the suggestion it offers from the title.",
    setupHeading: 'Set your Shopify store up like this',
    setupCards: [
      {
        title: 'Store currency: PKR',
        description:
          'Export files carry plain rupee numbers, so a PKR 1,500 product would list as $1,500 in a USD store.',
      },
      {
        title: 'Payments: prepaid or COD',
        description:
          'Both work. You place every Markaz order manually, so match your Shopify checkout to how you intend to place it.',
      },
      {
        title: 'Flat-rate shipping',
        description:
          'COD products carry delivery plus a cash-handling fee, set per product — the export’s pricing step shows each product’s real figures. Set a flat rate to cover them, or build them into your prices. Never weight-based — exported products carry no weight.',
      },
      {
        title: 'China products stay prepaid',
        description:
          'China-sourced items cannot be sold cash on delivery and take 10–17 days door-to-door. That note is already written into their descriptions.',
      },
    ],
    limitsPrefix: 'The limits.',
    limitsBody:
      'Up to 50 products per export and 100 new products per day. Re-exporting products you have already exported is always free, so refreshing prices and stock costs you nothing. The tool is free for every Markaz reseller.',
    faqHeading: 'Shopify questions',
    faqs: [
      {
        question: 'Do I need to install a Shopify app?',
        answer:
          "No. This is a CSV you import through Shopify's built-in importer. Nothing is installed in your store and there is no monthly app fee.",
      },
      {
        question: 'Will re-importing create duplicate products?',
        answer:
          'Not if you tick “Overwrite products with matching handles”. Shopify matches on the handle in the file and updates those products in place.',
      },
      {
        question: 'Do my customers see that products come from Markaz?',
        answer:
          'No. Supplier names are deliberately excluded from the file, and the Vendor field is yours — type your brand name at the download step and it applies to every product.',
      },
      {
        question: 'Does stock sync automatically?',
        answer:
          "No. An export is a snapshot of that day's prices and stock. Re-export before campaigns and at least weekly — re-exports are free, so staying current costs only a few clicks.",
      },
      {
        question: 'Who delivers, and how do I get paid?',
        answer:
          'Markaz delivers anywhere in Pakistan. When your store sells, you place that order on Markaz using the SKU from the line item, and you keep the difference between your price and the Markaz price.',
      },
      {
        question: 'What if an image fails to import?',
        answer:
          "Tell the Markaz team. Every exported image is served through our own normalising proxy specifically so Shopify's media validator accepts it, and we investigate anything it still rejects.",
      },
    ],
    relatedHeading: 'Not on Shopify?',
    relatedLinks: [
      { label: 'Selling on WooCommerce instead', target: 'sell-on-woocommerce' },
      { label: 'See exactly what is inside the export file', target: 'export-product-data' },
    ],
    bottomTitle: 'Ready to stock your Shopify store?',
    bottomSubtitle:
      'Favourite a few products on Markaz, then open the export tool and download your first CSV.',
    defaultExportFormat: 'shopify',
  },

  'sell-on-woocommerce': {
    slug: 'sell-on-woocommerce',
    pageTitle: 'Sell Markaz Products on WooCommerce – Markaz',
    badge: 'Free for every Markaz reseller',
    heroTitle: 'Sell Markaz products on your WooCommerce store',
    heroSubtitle:
      'Download a WooCommerce-ready CSV of the products you choose, at your own prices, and load it with the importer already built into WordPress. Images, variations and descriptions come with it. No plugin to buy, no subscription.',
    heroBullets: [
      "Built for WooCommerce's own importer — no plugin needed",
      'Simple and variable products handled correctly',
      'Large exports split into parts that shared hosting can digest',
      'Markaz delivers across Pakistan, prepaid or cash on delivery',
    ],
    secondaryCtaLabel: 'Read the WooCommerce import guide',
    stepsHeading: 'From Markaz to your WooCommerce store',
    stepsSubtitle: 'Four steps inside your WordPress admin.',
    steps: [
      {
        number: 1,
        title: 'Favourite what you want to sell',
        description:
          'Tap the heart on any Markaz product, Pakistan or China. Your favourites become the catalogue the export tool reads from.',
      },
      {
        number: 2,
        title: 'Set your prices',
        description:
          'Apply one margin to everything, or price each product yourself. The door price is spelled out per product: Markaz price, delivery, COD fee, and your profit.',
      },
      {
        number: 3,
        title: 'Download the WooCommerce CSV',
        description:
          'Products with one option export as simple products; products with several export as a variable parent plus its variations, using global attributes so WooCommerce links them properly.',
      },
      {
        number: 4,
        title: 'Products → Import',
        description:
          'In WordPress, upload the file, accept the suggested column mapping, and run it. Products arrive as drafts for review.',
      },
    ],
    calloutTitle: 'The one checkbox that decides everything',
    calloutBody:
      "WooCommerce's importer has an “Update existing products” checkbox, and it is unforgiving. Ticked, the importer becomes update-only: any product not already in your store is skipped with “No matching product exists to update”, so a first-time import appears to do nothing at all. Leave it UNCHECKED the first time, so products are created. Tick it later, when you re-import a fresh export to refresh prices and stock. If a file mixes new and existing products, run it twice — unchecked to create, then ticked to update.",
    setupHeading: 'Set your WooCommerce store up like this',
    setupCards: [
      {
        title: 'Currency: PKR',
        description:
          'Settings → General → Currency. Export files carry plain rupee numbers with no conversion.',
      },
      {
        title: 'Payments: prepaid or COD',
        description:
          'Both work, because you place every Markaz order manually. Match your WooCommerce checkout to how you intend to place it so nobody pays twice.',
      },
      {
        title: 'Flat-rate shipping',
        description:
          'COD products carry delivery plus cash handling, set per product — the pricing step shows the real figures. Configure a flat rate to cover them, or fold them into prices. Avoid weight-based rules — exported products carry no weight, so those rates would quote wrong.',
      },
      {
        title: 'Import the parts in order',
        description:
          'Big exports download as a zip of numbered parts. WooCommerce sideloads every image during import, which is what exhausts budget hosting — run part 1, then part 2, and so on.',
      },
    ],
    limitsPrefix: 'The limits.',
    limitsBody:
      'Up to 50 products per export and 100 new products per day. Re-exporting products you already exported never counts against that, so keeping your catalogue fresh is free. The tool itself is free for every Markaz reseller.',
    faqHeading: 'WooCommerce questions',
    faqs: [
      {
        question: 'Do I need a paid plugin?',
        answer:
          'No. WooCommerce ships with a CSV product importer and the export file is built for it. Nothing to buy, nothing to subscribe to.',
      },
      {
        question: 'My import skipped everything with “No matching product exists to update”.',
        answer:
          'That means “Update existing products” was ticked while those products were not yet in your store — update-only mode never creates anything. Re-run the same file with the box unchecked and they will all be created.',
      },
      {
        question: 'Products imported as out of stock with no price. Why?',
        answer:
          'That is the signature of an older export file, where single-variant products were written as variable parents. Delete those drafts and import a fresh export — single-option products now arrive as simple products carrying price and stock directly.',
      },
      {
        question: 'Why is my export split into several files?',
        answer:
          'Because WooCommerce downloads every product image while importing, and one large file exhausts the execution limit on shared hosting. Parts are sized to import comfortably; run them in order.',
      },
      {
        question: 'Do my customers see Markaz?',
        answer:
          'No. Supplier names are left out of the file entirely, and products carry your prices and your own branding.',
      },
      {
        question: 'Who handles delivery?',
        answer:
          "Markaz, anywhere in Pakistan. Your store's order line carries a SKU identifying the exact Markaz product and variant; you place that order on Markaz and keep the margin.",
      },
    ],
    relatedHeading: 'Not on WooCommerce?',
    relatedLinks: [
      { label: 'Selling on Shopify instead', target: 'sell-on-shopify' },
      { label: 'See exactly what is inside the export file', target: 'export-product-data' },
    ],
    bottomTitle: 'Ready to stock your WooCommerce store?',
    bottomSubtitle:
      'Favourite a few products on Markaz, then open the export tool and download your first file.',
    defaultExportFormat: 'woocommerce',
  },

  'export-product-data': {
    slug: 'export-product-data',
    pageTitle: 'Export Product Data for Dropshipping – Markaz',
    badge: 'Product data for dropshippers',
    heroTitle: 'Export Markaz product data for your dropshipping store',
    heroSubtitle:
      'Get a clean product file — names, descriptions, images, variants, prices and SKUs — for the Markaz products you choose. Import it into Shopify or WooCommerce, or open it in Excel and do whatever you like with it.',
    heroBullets: [
      'Three formats: Shopify CSV, WooCommerce CSV, or plain Excel',
      'Images, variants and descriptions included — not just names and prices',
      'Every row carries a SKU that maps back to the exact Markaz product',
      'Free, with no app, no plugin and no subscription',
    ],
    secondaryCtaLabel: 'Read the import guide',
    stepsHeading: 'How the export works',
    stepsSubtitle: 'You choose the products; the file is built to order.',
    steps: [
      {
        number: 1,
        title: 'Build your list with favourites',
        description:
          'Favourite products on Markaz and they become your export catalogue. There is no separate list to maintain.',
      },
      {
        number: 2,
        title: 'Price the products',
        description:
          'Set one margin across the list or price rows individually. Delivery and COD charges are shown per product, so the file reflects real economics rather than a guess.',
      },
      {
        number: 3,
        title: 'Choose your format',
        description:
          "The two CSVs are shaped for Shopify's and WooCommerce's importers. The Excel file is the same data in a spreadsheet — for any other platform, or for your own analysis.",
      },
      {
        number: 4,
        title: 'Import, or work with the data',
        description:
          'Load it into your store, or open it in Excel first to adjust titles, plan campaigns, or price against competitors before importing.',
      },
    ],
    calloutTitle: 'What is actually in the file',
    calloutBody:
      'Product name and description, every image URL, each variant on its own row with its own price, your selling price, and a SKU shaped MKZ-{productId}-{variantId} that identifies the exact Markaz product and variant. Product type and tags are filled in from Markaz categories. Two things are deliberately absent — supplier names and internal identifiers — because your customers must never see where a product came from, and several store themes display those fields publicly. The Vendor column is left empty for your own brand name.',
    setupHeading: 'What the data assumes',
    setupCards: [
      {
        title: 'Prices are in PKR',
        description:
          'Plain rupee numbers, no currency symbol and no conversion. Your store should be set to PKR.',
      },
      {
        title: 'It is a snapshot, not a feed',
        description:
          'The file reflects the day it was generated. Nothing syncs afterwards — re-export to refresh, which is free for products you have exported before.',
      },
      {
        title: 'No weights',
        description:
          'Markaz does not expose product weights, so exported rows carry none. Use flat-rate shipping rather than weight-based rules.',
      },
      {
        title: 'China rows are marked',
        description:
          'Products sourced from China carry an advance-payment note in the description, because they cannot be sold cash on delivery and take 10–17 days.',
      },
    ],
    limitsPrefix: 'How much you can export.',
    limitsBody:
      'Up to 50 products per export, 5 exports and 100 new products per day. Re-exporting products you already exported is unlimited and free, which is what makes a weekly refresh practical.',
    faqHeading: 'Data questions',
    faqs: [
      {
        question: 'Is there an API or an automatic feed?',
        answer:
          'Not today. The export is a file you generate and download when you want it — deliberately simple, with nothing to authenticate, host, or keep running.',
      },
      {
        question: 'Can I edit the file before importing?',
        answer:
          'Yes, and many resellers do — rewriting titles or descriptions in Excel is common. Keep the SKU column exactly as it is; that is how orders map back to Markaz products.',
      },
      {
        question: 'Does the data include supplier information?',
        answer:
          'No, by design. Supplier names are Markaz-internal, and several store themes display that field publicly, so it is excluded from every format.',
      },
      {
        question: 'What happens to a product that goes out of stock?',
        answer:
          'Out-of-stock products are left out of the file, and when you revisit the tool it reports what changed since your last export — price moves, stock-outs, and products no longer available.',
      },
      {
        question: 'Can I use the data on a platform you do not support?',
        answer:
          'Yes. Take the Excel export and map its columns to whatever your platform expects. The Shopify and WooCommerce formats are conveniences, not restrictions.',
      },
      {
        question: 'Does exporting cost anything?',
        answer:
          'No. The tool is free for every Markaz reseller; you earn the difference between your selling price and the Markaz price.',
      },
    ],
    relatedHeading: 'Ready to pick a platform?',
    relatedLinks: [
      { label: 'Importing into Shopify', target: 'sell-on-shopify' },
      { label: 'Importing into WooCommerce', target: 'sell-on-woocommerce' },
    ],
    bottomTitle: 'Generate your first product file',
    bottomSubtitle:
      'Favourite a few products on Markaz, then open the export tool and choose your format.',
    defaultExportFormat: 'excel',
  },
};
