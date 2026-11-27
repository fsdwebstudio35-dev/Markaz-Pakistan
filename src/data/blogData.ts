export interface BlogCategoryPill {
  name: string;
  count: string;
  href: string;
  slug: string;
}

export interface BlogPostCard {
  slug: string;
  href: string;
  image: string;
  category: string;
  date: string;
  title: string;
  summary: string;
}

export interface BlogSectionGroup {
  title: string;
  moreLabel: string;
  moreHref: string;
  posts: BlogPostCard[];
}

export const BLOG_CATEGORIES: BlogCategoryPill[] = [
  {
    "name": "Business Ideas",
    "count": "203",
    "href": "/blog-post/category/business-ideas",
    "slug": "business-ideas"
  },
  {
    "name": "Dropshipping",
    "count": "58",
    "href": "/blog-post/category/dropshipping",
    "slug": "dropshipping"
  },
  {
    "name": "Online Selling",
    "count": "43",
    "href": "/blog-post/category/online-selling",
    "slug": "online-selling"
  },
  {
    "name": "Online Shopping",
    "count": "38",
    "href": "/blog-post/category/online-shopping",
    "slug": "online-shopping"
  },
  {
    "name": "Company",
    "count": "15",
    "href": "/blog-post/category/company",
    "slug": "company"
  },
  {
    "name": "Books",
    "count": "14",
    "href": "/blog-post/category/books",
    "slug": "books"
  },
  {
    "name": "Marketing",
    "count": "10",
    "href": "/blog-post/category/marketing",
    "slug": "marketing"
  },
  {
    "name": "Earning Apps",
    "count": "10",
    "href": "/blog-post/category/earning-apps",
    "slug": "earning-apps"
  },
  {
    "name": "Case Study",
    "count": "8",
    "href": "/blog-post/category/case-study",
    "slug": "case-study"
  },
  {
    "name": "Product",
    "count": "7",
    "href": "/blog-post/category/product",
    "slug": "product"
  },
  {
    "name": "Growth",
    "count": "6",
    "href": "/blog-post/category/growth",
    "slug": "growth"
  }
];

export const BLOG_SECTIONS: BlogSectionGroup[] = [
  {
    "title": "Latest from across the blog",
    "moreLabel": "",
    "moreHref": "",
    "posts": [
      {
        "slug": "abaya-fabrics-compared-nida-crepe-georgette",
        "href": "/blog-post/abaya-fabrics-compared-nida-crepe-georgette",
        "image": "/static-pages/blog-images/blog_8e6814d7d874.png",
        "category": "Online Shopping",
        "date": "15 Oct 2026",
        "title": "Abaya Fabrics in Pakistan: Nida, Crepe and Georgette Compared",
        "summary": "Nida, crepe or georgette? How the three abaya fabrics differ on drape, creasing and opacity, which suits Pakistani heat, and how to read a listing."
      },
      {
        "slug": "who-pays-delivery-charges-in-dropshipping-pakistan",
        "href": "/blog-post/who-pays-delivery-charges-in-dropshipping-pakistan",
        "image": "/static-pages/blog-images/blog_0524e1df8802.png",
        "category": "Dropshipping",
        "date": "14 Sep 2026",
        "title": "Who Pays Delivery Charges in Dropshipping? (Pakistan)",
        "summary": "The customer pays delivery on an order that completes. You carry it when a COD parcel is refused. How Pakistani resellers price for both."
      },
      {
        "slug": "how-to-handle-refunds-returns-as-a-reseller",
        "href": "/blog-post/how-to-handle-refunds-returns-as-a-reseller",
        "image": "/static-pages/blog-images/blog_80fba29bfd6c.png",
        "category": "Online Selling",
        "date": "17 Sep 2026",
        "title": "How to Handle Refunds & Returns as a Reseller in Pakistan",
        "summary": "A refund request is not a fight. The policy to write first, the four kinds of return, what to say in the chat, and how to settle a COD refund."
      },
      {
        "slug": "what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "href": "/blog-post/what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "image": "/static-pages/blog-images/blog_79c0d2a90847.png",
        "category": "Business Ideas",
        "date": "30 Oct 2026",
        "title": "What Is FOB Price? Shipping Terms for Pakistani Buyers",
        "summary": "FOB price is what a supplier charges to load your goods onto the ship. What EXW, FOB, CIF and DDP each cover, and what lands in Pakistan."
      },
      {
        "slug": "how-to-sell-things-on-instagram-without-a-website",
        "href": "/blog-post/how-to-sell-things-on-instagram-without-a-website",
        "image": "/static-pages/blog-images/blog_a7424e015de9.png",
        "category": "Marketing",
        "date": "9 Jun 2026",
        "title": "How to sell things on Instagram without a website",
        "summary": "Discover how to earn money through social commerce in Pakistan using Markaz and Instagram. Learn about opportunities for resellers, especially women entrepreneurs."
      },
      {
        "slug": "easy-ways-to-earn-money-in-pakistan",
        "href": "/blog-post/easy-ways-to-earn-money-in-pakistan",
        "image": "/static-pages/blog-images/blog_6a9fdcd500cd.webp",
        "category": "Earning Apps",
        "date": "9 Feb 2025",
        "title": "14 Easy Ways to Earn Money in Pakistan (2026)",
        "summary": "Wondering what are the top easy ways to earn money in Pakistan? We have you covered with our ultimate guide for 2024!"
      },
      {
        "slug": "learn-why-markaz-is-the-1-online-app-in-pakistan",
        "href": "/blog-post/learn-why-markaz-is-the-1-online-app-in-pakistan",
        "image": "/static-pages/blog-images/blog_237ad97aaaf4.webp",
        "category": "Company",
        "date": "31 Oct 2024",
        "title": "Why Markaz Is the #1 Online App in Pakistan (2026)",
        "summary": "Discover why Markaz is Pakistan's #1 online app, empowering entrepreneurs with over 150,000 products for hassle-free reselling and dropshipping."
      },
      {
        "slug": "art-supplies-and-stationery-for-beginners",
        "href": "/blog-post/art-supplies-and-stationery-for-beginners",
        "image": "/static-pages/blog-images/blog_d1f7d4fd5348.png",
        "category": "Books",
        "date": "13 Jul 2026",
        "title": "Starting to Draw or Paint? The Beginner's Art Supply Guide for Pakistan",
        "summary": "The art supplies actually worth buying as a beginner — sketching, watercolour and calligraphy starter kits without overspending, all with COD across Pakistan."
      }
    ]
  },
  {
    "title": "Online Shopping",
    "moreLabel": "View all 38 →",
    "moreHref": "/blog-post/category/online-shopping",
    "posts": [
      {
        "slug": "abaya-fabrics-compared-nida-crepe-georgette",
        "href": "/blog-post/abaya-fabrics-compared-nida-crepe-georgette",
        "image": "/static-pages/blog-images/blog_8e6814d7d874.png",
        "category": "Online Shopping",
        "date": "15 Oct 2026",
        "title": "Abaya Fabrics in Pakistan: Nida, Crepe and Georgette Compared",
        "summary": "Nida, crepe or georgette? How the three abaya fabrics differ on drape, creasing and opacity, which suits Pakistani heat, and how to read a listing."
      },
      {
        "slug": "power-banks-how-many-mah-do-you-need",
        "href": "/blog-post/power-banks-how-many-mah-do-you-need",
        "image": "/static-pages/blog-images/blog_dae83ab15e2c.png",
        "category": "Online Shopping",
        "date": "6 Oct 2026",
        "title": "Best Power Bank in Pakistan: How Many mAh Do You Need?",
        "summary": "Most people need 10,000mAh. How to size a power bank from your phone's battery, why the rated number never arrives, the weight test and flight limits."
      },
      {
        "slug": "how-to-get-your-shoe-size-right-when-ordering",
        "href": "/blog-post/how-to-get-your-shoe-size-right-when-ordering",
        "image": "/static-pages/blog-images/blog_9cbb762c224c.png",
        "category": "Online Shopping",
        "date": "3 Oct 2026",
        "title": "How to Get Your Shoe Size Right When Ordering",
        "summary": "Measure your foot in cm, then buy against the seller's chart. How UK, US, EU and CN sizes line up, why China shoes run small, what to check at the door."
      },
      {
        "slug": "picking-a-school-bag-that-lasts-the-year",
        "href": "/blog-post/picking-a-school-bag-that-lasts-the-year",
        "image": "/static-pages/blog-images/blog_818a9d64aee6.png",
        "category": "Online Shopping",
        "date": "2 Oct 2026",
        "title": "Picking a School Bag That Lasts the Year",
        "summary": "How to pick a school bag that survives the year: the zip, strap joins, base and stitching to check, sizing by grade, and what to inspect on delivery."
      },
      {
        "slug": "what-to-gift-someone-you-barely-know",
        "href": "/blog-post/what-to-gift-someone-you-barely-know",
        "image": "/static-pages/blog-images/blog_e7c68653f4ae.png",
        "category": "Online Shopping",
        "date": "30 Sep 2026",
        "title": "What to Gift Someone You Barely Know",
        "summary": "Gift ideas for a colleague, a neighbour or an in-law you barely know: the sizeless picks that are hard to get wrong, what to avoid, and how to order in time."
      },
      {
        "slug": "office-wear-for-women-in-pakistan-building-a-work-capsule",
        "href": "/blog-post/office-wear-for-women-in-pakistan-building-a-work-capsule",
        "image": "/static-pages/blog-images/blog_42de66ae03fb.png",
        "category": "Online Shopping",
        "date": "29 Sep 2026",
        "title": "Office Wear for Women in Pakistan: Building a Work Capsule",
        "summary": "An office capsule wardrobe for Pakistan: how many pieces you need, fabrics that survive summer, the palette rule, and ordering online without sizing errors."
      },
      {
        "slug": "choosing-toys-by-age-without-wasting-money",
        "href": "/blog-post/choosing-toys-by-age-without-wasting-money",
        "image": "/static-pages/blog-images/blog_4233701f282d.png",
        "category": "Online Shopping",
        "date": "28 Sep 2026",
        "title": "Choosing Toys by Age Without Wasting Money",
        "summary": "How to choose toys by age in Pakistan: what the 3+ label means, what works at each stage, the safety checks to do at the door, and where money gets wasted."
      },
      {
        "slug": "choosing-a-water-bottle-that-survives-a-pakistani-summer",
        "href": "/blog-post/choosing-a-water-bottle-that-survives-a-pakistani-summer",
        "image": "/static-pages/blog-images/blog_87e855dc45e8.png",
        "category": "Online Shopping",
        "date": "27 Sep 2026",
        "title": "Choosing a Water Bottle That Survives a Pakistani Summer",
        "summary": "How to pick a water bottle that holds up to a Pakistani summer: double-wall vacuum vs plastic, which lids leak, sizing, and what to check before you pay."
      }
    ]
  },
  {
    "title": "Dropshipping",
    "moreLabel": "View all 58 →",
    "moreHref": "/blog-post/category/dropshipping",
    "posts": [
      {
        "slug": "who-pays-delivery-charges-in-dropshipping-pakistan",
        "href": "/blog-post/who-pays-delivery-charges-in-dropshipping-pakistan",
        "image": "/static-pages/blog-images/blog_0524e1df8802.png",
        "category": "Dropshipping",
        "date": "14 Sep 2026",
        "title": "Who Pays Delivery Charges in Dropshipping? (Pakistan)",
        "summary": "The customer pays delivery on an order that completes. You carry it when a COD parcel is refused. How Pakistani resellers price for both."
      },
      {
        "slug": "cod-return-rates-in-pakistan-how-to-reduce-them",
        "href": "/blog-post/cod-return-rates-in-pakistan-how-to-reduce-them",
        "image": "/static-pages/blog-images/blog_f6f6876a8046.png",
        "category": "Dropshipping",
        "date": "12 Sep 2026",
        "title": "COD Return Rates in Pakistan: Measure Yours, Then Cut It",
        "summary": "Refused COD parcels quietly decide whether a reseller's margin survives. How to measure your own RTO rate, cost a failed parcel, and bring the number down."
      },
      {
        "slug": "dropshipping-in-lahore-supplier-cod-guide",
        "href": "/blog-post/dropshipping-in-lahore-supplier-cod-guide",
        "image": "/static-pages/blog-images/blog_52bd60cc4994.png",
        "category": "Dropshipping",
        "date": "11 Aug 2026",
        "title": "Dropshipping in Lahore: Supplier & COD Guide",
        "summary": "How dropshipping works in Lahore: where resellers find suppliers, how cash on delivery pays out, what sells here, and how to cut costly refusals."
      },
      {
        "slug": "kids-toys-wholesale-in-pakistan-for-resellers",
        "href": "/blog-post/kids-toys-wholesale-in-pakistan-for-resellers",
        "image": "/static-pages/blog-images/blog_463b2be95f1b.png",
        "category": "Dropshipping",
        "date": "10 Aug 2026",
        "title": "Kids' Toys Wholesale in Pakistan for Resellers",
        "summary": "The three ways Pakistani resellers source toys wholesale, which toy categories actually move, what to check for safety, and how to price around COD returns."
      },
      {
        "slug": "dropshipping-in-karachi-cod-how-to-start",
        "href": "/blog-post/dropshipping-in-karachi-cod-how-to-start",
        "image": "/static-pages/blog-images/blog_2f99a0276d7d.png",
        "category": "Dropshipping",
        "date": "9 Aug 2026",
        "title": "Dropshipping in Karachi: COD & How to Start",
        "summary": "How dropshipping works in Karachi: cutting COD refusals, where the stock comes from, what sells here, and how to take your first order without buying any."
      },
      {
        "slug": "best-home-kitchen-products-to-resell-in-pakistan",
        "href": "/blog-post/best-home-kitchen-products-to-resell-in-pakistan",
        "image": "/static-pages/blog-images/blog_3ab2185d3025.png",
        "category": "Dropshipping",
        "date": "8 Aug 2026",
        "title": "Best Home & Kitchen Products to Resell in Pakistan",
        "summary": "The home and kitchen categories that actually sell in Pakistan, the ones that break in transit, and how to price, pack and source them as a reseller."
      },
      {
        "slug": "best-gadgets-accessories-to-dropship-in-pakistan",
        "href": "/blog-post/best-gadgets-accessories-to-dropship-in-pakistan",
        "image": "/static-pages/blog-images/blog_19e6802e34d9.png",
        "category": "Dropshipping",
        "date": "7 Aug 2026",
        "title": "Best Gadgets & Accessories to Dropship in Pakistan",
        "summary": "The gadget and accessory categories that actually sell in Pakistan, the ones that cause returns, and how to price and source them as a reseller."
      },
      {
        "slug": "daraz-vs-markaz-for-resellers-fees-cod-margins",
        "href": "/blog-post/daraz-vs-markaz-for-resellers-fees-cod-margins",
        "image": "/static-pages/blog-images/blog_072e5d30101a.png",
        "category": "Dropshipping",
        "date": "6 Aug 2026",
        "title": "Daraz vs Markaz for Resellers: Fees, COD & Margins",
        "summary": "Daraz vs Markaz for resellers in Pakistan: how the fees actually stack up, who carries the cash-on-delivery risk, and how the margin maths differs."
      }
    ]
  },
  {
    "title": "Online Selling",
    "moreLabel": "View all 43 →",
    "moreHref": "/blog-post/category/online-selling",
    "posts": [
      {
        "slug": "how-to-handle-refunds-returns-as-a-reseller",
        "href": "/blog-post/how-to-handle-refunds-returns-as-a-reseller",
        "image": "/static-pages/blog-images/blog_80fba29bfd6c.png",
        "category": "Online Selling",
        "date": "17 Sep 2026",
        "title": "How to Handle Refunds & Returns as a Reseller in Pakistan",
        "summary": "A refund request is not a fight. The policy to write first, the four kinds of return, what to say in the chat, and how to settle a COD refund."
      },
      {
        "slug": "how-to-get-repeat-customers-when-selling-online",
        "href": "/blog-post/how-to-get-repeat-customers-when-selling-online",
        "image": "/static-pages/blog-images/blog_a65114adae26.png",
        "category": "Online Selling",
        "date": "16 Sep 2026",
        "title": "How to Get Repeat Customers When Selling Online in Pakistan",
        "summary": "Your second sale costs far less than your first. The saved customer list, the three follow-up messages and the parcel habits that bring buyers back."
      },
      {
        "slug": "how-to-make-instagram-reels-that-sell-products",
        "href": "/blog-post/how-to-make-instagram-reels-that-sell-products",
        "image": "/static-pages/blog-images/blog_70ed562ce6cf.png",
        "category": "Online Selling",
        "date": "15 Sep 2026",
        "title": "How to Make Instagram Reels That Sell Products in Pakistan",
        "summary": "A Reel sells when it shows the product working in three seconds and says the price. The filming, captions and DM flow that turn views into orders."
      },
      {
        "slug": "how-to-build-customer-trust-when-selling-online-in-pakistan",
        "href": "/blog-post/how-to-build-customer-trust-when-selling-online-in-pakistan",
        "image": "/static-pages/blog-images/blog_0fc0c36391e6.png",
        "category": "Online Selling",
        "date": "13 Sep 2026",
        "title": "How to Build Customer Trust When Selling Online in Pakistan",
        "summary": "Pakistani buyers have been burned before. The signals that make a stranger order from a new online seller, and the ones that quietly lose the sale."
      },
      {
        "slug": "is-affiliate-marketing-halal-an-islamic-perspective",
        "href": "/blog-post/is-affiliate-marketing-halal-an-islamic-perspective",
        "image": "/static-pages/blog-images/blog_0ed7ebd49044.png",
        "category": "Online Selling",
        "date": "11 Sep 2026",
        "title": "Is Affiliate Marketing Halal? An Islamic Perspective",
        "summary": "Affiliate marketing is paid referral, not trading. The conditions scholars attach, the practices that break them, and how to check a programme first."
      },
      {
        "slug": "product-bundling-raise-your-average-order-value",
        "href": "/blog-post/product-bundling-raise-your-average-order-value",
        "image": "/static-pages/blog-images/blog_21f3d5fbf948.png",
        "category": "Online Selling",
        "date": "16 Aug 2026",
        "title": "Product Bundling: Raise Your Average Order Value",
        "summary": "Your cost per parcel is fixed, so a second item in the same order is nearly all margin. Five bundle types, how to price one, and what it does to COD."
      },
      {
        "slug": "packaging-branding-for-small-online-sellers-in-pakistan",
        "href": "/blog-post/packaging-branding-for-small-online-sellers-in-pakistan",
        "image": "/static-pages/blog-images/blog_2a40861e3045.png",
        "category": "Online Selling",
        "date": "15 Aug 2026",
        "title": "Packaging & Branding for Small Online Sellers in Pakistan",
        "summary": "Packaging protects the parcel; branding makes the buyer remember you. What a small Pakistani seller should buy, what to skip, and what to spend on later."
      },
      {
        "slug": "tiktok-shop-for-resellers-in-pakistan-how-to-start",
        "href": "/blog-post/tiktok-shop-for-resellers-in-pakistan-how-to-start",
        "image": "/static-pages/blog-images/blog_eb9db33c1cc2.png",
        "category": "Online Selling",
        "date": "14 Aug 2026",
        "title": "TikTok Shop for Resellers in Pakistan: How to Start",
        "summary": "TikTok Shop is not open to Pakistani sellers yet. Here is the setup that works now: TikTok as the shop window, orders closed on WhatsApp, COD."
      }
    ]
  },
  {
    "title": "Business Ideas",
    "moreLabel": "View all 203 →",
    "moreHref": "/blog-post/category/business-ideas",
    "posts": [
      {
        "slug": "what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "href": "/blog-post/what-is-fob-price-shipping-terms-for-pakistani-buyers",
        "image": "/static-pages/blog-images/blog_79c0d2a90847.png",
        "category": "Business Ideas",
        "date": "30 Oct 2026",
        "title": "What Is FOB Price? Shipping Terms for Pakistani Buyers",
        "summary": "FOB price is what a supplier charges to load your goods onto the ship. What EXW, FOB, CIF and DDP each cover, and what lands in Pakistan."
      },
      {
        "slug": "what-is-white-labeling-and-when-it-pays-in-pakistan",
        "href": "/blog-post/what-is-white-labeling-and-when-it-pays-in-pakistan",
        "image": "/static-pages/blog-images/blog_666580f88c8d.png",
        "category": "Business Ideas",
        "date": "19 Oct 2026",
        "title": "What Is White Labeling? And When It Pays in Pakistan",
        "summary": "White labeling means selling a generic product under your own brand. What it involves, how it differs from private label and OEM, and when it pays."
      },
      {
        "slug": "print-on-demand-in-pakistan-what-actually-works",
        "href": "/blog-post/print-on-demand-in-pakistan-what-actually-works",
        "image": "/static-pages/blog-images/blog_36aa1fa1bbea.png",
        "category": "Business Ideas",
        "date": "18 Oct 2026",
        "title": "Print on Demand in Pakistan: What Actually Works",
        "summary": "Print on demand in Pakistan breaks on payments, not printing. What works: a local printer, designs a second buyer wants, and prepaid batch orders."
      },
      {
        "slug": "how-to-open-a-cdc-investor-account-in-pakistan",
        "href": "/blog-post/how-to-open-a-cdc-investor-account-in-pakistan",
        "image": "/static-pages/blog-images/blog_87ede9927207.png",
        "category": "Business Ideas",
        "date": "5 Oct 2026",
        "title": "How to Open a CDC Investor Account in Pakistan",
        "summary": "What a CDC account actually holds, the two ways to hold one, what you need to open it, and what it does not protect you from."
      },
      {
        "slug": "what-the-kse-100-actually-measures",
        "href": "/blog-post/what-the-kse-100-actually-measures",
        "image": "/static-pages/blog-images/blog_d97516ae564c.png",
        "category": "Business Ideas",
        "date": "5 Oct 2026",
        "title": "What the KSE-100 Actually Measures",
        "summary": "The KSE-100 is 100 companies, not the whole market. What the level means, how the weighting works, and why a rising index can mislead."
      },
      {
        "slug": "psx-dividends-from-board-approval-to-your-bank",
        "href": "/blog-post/psx-dividends-from-board-approval-to-your-bank",
        "image": "/static-pages/blog-images/blog_08d88c62e437.png",
        "category": "Business Ideas",
        "date": "5 Oct 2026",
        "title": "PSX Dividends: From Board Approval to Your Bank",
        "summary": "The dates between a board approving a dividend and cash arriving, why the ex-date decides who gets paid, and what yield does not tell you."
      },
      {
        "slug": "is-a-psx-stock-shariah-compliant-the-screens-explained",
        "href": "/blog-post/is-a-psx-stock-shariah-compliant-the-screens-explained",
        "image": "/static-pages/blog-images/blog_c0dbc9f66d0a.png",
        "category": "Business Ideas",
        "date": "5 Oct 2026",
        "title": "Is a PSX Stock Shariah-Compliant? The Screens Explained",
        "summary": "Screening tests the balance sheet as well as the business. Why a permissible company can fail, and why compliant status changes."
      },
      {
        "slug": "calculating-zakat-on-a-psx-portfolio",
        "href": "/blog-post/calculating-zakat-on-a-psx-portfolio",
        "image": "/static-pages/blog-images/blog_445d096226ec.png",
        "category": "Business Ideas",
        "date": "5 Oct 2026",
        "title": "Calculating Zakat on a PSX Portfolio",
        "summary": "Why the reason you hold shares changes the treatment, which value you use, and how deduction at source fits in."
      }
    ]
  },
  {
    "title": "Marketing",
    "moreLabel": "View all 10 →",
    "moreHref": "/blog-post/category/marketing",
    "posts": [
      {
        "slug": "how-to-sell-things-on-instagram-without-a-website",
        "href": "/blog-post/how-to-sell-things-on-instagram-without-a-website",
        "image": "/static-pages/blog-images/blog_a7424e015de9.png",
        "category": "Marketing",
        "date": "9 Jun 2026",
        "title": "How to sell things on Instagram without a website",
        "summary": "Discover how to earn money through social commerce in Pakistan using Markaz and Instagram. Learn about opportunities for resellers, especially women entrepreneurs."
      },
      {
        "slug": "facebook-ads-library",
        "href": "/blog-post/facebook-ads-library",
        "image": "/static-pages/blog-images/blog_810e9d53ef51.webp",
        "category": "Marketing",
        "date": "14 Jan 2025",
        "title": "How to Use the Facebook Ads Library for Market Research",
        "summary": "Enhance your advertising strategy with Facebook Ads Library. Gain insights and stay ahead of the competition."
      },
      {
        "slug": "make-money-with-facebook-ads",
        "href": "/blog-post/make-money-with-facebook-ads",
        "image": "/static-pages/blog-images/blog_df194f18f330.webp",
        "category": "Marketing",
        "date": "31 Oct 2024",
        "title": "Make Money with Facebook Ads | Proven Strategies for Profitable Earnings",
        "summary": "Unlock Facebook ad revenue with proven strategies for targeted advertising. Elevate your earnings today!"
      },
      {
        "slug": "best-e-commerce-platforms",
        "href": "/blog-post/best-e-commerce-platforms",
        "image": "/static-pages/blog-images/blog_e59ec3ec38a1.png",
        "category": "Marketing",
        "date": "30 Oct 2024",
        "title": "5 Best E-Commerce Platforms in Pakistan, Ranked (2026)",
        "summary": "Find the best e-commerce platforms in Pakistan with our ranking guide. Launch and grow your online business successfully"
      },
      {
        "slug": "customer-satisfaction",
        "href": "/blog-post/customer-satisfaction",
        "image": "/static-pages/blog-images/blog_20d49d151019.jpeg",
        "category": "Marketing",
        "date": "28 Sep 2024",
        "title": "The Importance of Customer Satisfaction for Small Businesses",
        "summary": "Unleash business success: prioritize customer satisfaction, boost loyalty, increase sales. Learn more!"
      },
      {
        "slug": "free-publicity-ideas",
        "href": "/blog-post/free-publicity-ideas",
        "image": "/static-pages/blog-images/blog_a596d2f76868.webp",
        "category": "Marketing",
        "date": "28 Sep 2024",
        "title": "5 Free Publicity Ideas to Get Your Business Press",
        "summary": "Discover 5 free publicity ideas to promote your business effectively, from leveraging social media to engaging with local media and influencers."
      },
      {
        "slug": "how-does-merchandising-work",
        "href": "/blog-post/how-does-merchandising-work",
        "image": "/static-pages/blog-images/blog_9af77699b989.webp",
        "category": "Marketing",
        "date": "28 Sep 2024",
        "title": "How does Merchandising Work? Everything you need to know",
        "summary": "Do you know what goes into an effective online merchandising strategy? Here are all the essentials that you need to know"
      },
      {
        "slug": "how-to-advertise-products-online",
        "href": "/blog-post/how-to-advertise-products-online",
        "image": "/static-pages/blog-images/blog_3799a5d29ffc.webp",
        "category": "Marketing",
        "date": "28 Sep 2024",
        "title": "The 8 Best Ways to Advertise Products Online",
        "summary": "Maximize online sales: 8 best ways to advertise products and grow your business!"
      }
    ]
  },
  {
    "title": "Earning Apps",
    "moreLabel": "View all 10 →",
    "moreHref": "/blog-post/category/earning-apps",
    "posts": [
      {
        "slug": "easy-ways-to-earn-money-in-pakistan",
        "href": "/blog-post/easy-ways-to-earn-money-in-pakistan",
        "image": "/static-pages/blog-images/blog_6a9fdcd500cd.webp",
        "category": "Earning Apps",
        "date": "9 Feb 2025",
        "title": "14 Easy Ways to Earn Money in Pakistan (2026)",
        "summary": "Wondering what are the top easy ways to earn money in Pakistan? We have you covered with our ultimate guide for 2024!"
      },
      {
        "slug": "best-online-earning-apps-and-websites-in-pakistan",
        "href": "/blog-post/best-online-earning-apps-and-websites-in-pakistan",
        "image": "/static-pages/blog-images/blog_fd6ccf0e356a.webp",
        "category": "Earning Apps",
        "date": "1 Nov 2024",
        "title": "57 Best Online Earning Apps in Pakistan (2026)",
        "summary": "Looking for an easy way to earn some extra money? Check out these top 57 online earning apps and websites!"
      },
      {
        "slug": "online-work-opportunities-without-investment",
        "href": "/blog-post/online-work-opportunities-without-investment",
        "image": "/static-pages/blog-images/blog_3fa1f0953504.webp",
        "category": "Earning Apps",
        "date": "31 Oct 2024",
        "title": "15 Online Work Opportunities Without Investment in Pakistan (2026)",
        "summary": "Explore diverse online job categories: writing, design, marketing, web development, etc. Find your perfect fit!"
      },
      {
        "slug": "sell-products-online-in-pakistan",
        "href": "/blog-post/sell-products-online-in-pakistan",
        "image": "/static-pages/blog-images/blog_ea5c2faebb00.webp",
        "category": "Earning Apps",
        "date": "22 Oct 2024",
        "title": "Sell Products Online in Pakistan through the Markaz App",
        "summary": "With the help of social commerce platforms like the Markaz App, online selling has never been easier in Pakistan"
      },
      {
        "slug": "free-earning-websites",
        "href": "/blog-post/free-earning-websites",
        "image": "/static-pages/blog-images/blog_103dd4538e19.webp",
        "category": "Earning Apps",
        "date": "22 Oct 2024",
        "title": "23 Free Earning Websites in Pakistan (2026)",
        "summary": "Explore 15+ reliable and trusted Pakistani websites for free online earning from home with this comprehensive list."
      },
      {
        "slug": "money-making-apps-in-pakistan",
        "href": "/blog-post/money-making-apps-in-pakistan",
        "image": "/static-pages/blog-images/blog_035f87037751.webp",
        "category": "Earning Apps",
        "date": "22 Oct 2024",
        "title": "17 Best Money Making Apps in Pakistan (2026)",
        "summary": "Discover 17 of the best money-making apps in Pakistan, offering easy ways to earn extra income through tasks, freelancing, and reselling."
      },
      {
        "slug": "zarya-app",
        "href": "/blog-post/zarya-app",
        "image": "/static-pages/blog-images/blog_648da51dcd46.webp",
        "category": "Earning Apps",
        "date": "4 Oct 2024",
        "title": "Markaz vs Zarya App: The Best Alternative in Pakistan (2026)",
        "summary": "Check out why Markaz is the best Zarya App Alternative for 2024."
      },
      {
        "slug": "make-money-on-instagram",
        "href": "/blog-post/make-money-on-instagram",
        "image": "/static-pages/blog-images/blog_5fc2a4113e36.webp",
        "category": "Earning Apps",
        "date": "28 Sep 2024",
        "title": "7 Best Ways to Make Money on Instagram (2026)",
        "summary": "Unlock Instagram's earning potential with the 7 best ways to make money on this popular social media platform."
      }
    ]
  },
  {
    "title": "Company",
    "moreLabel": "View all 15 →",
    "moreHref": "/blog-post/category/company",
    "posts": [
      {
        "slug": "learn-why-markaz-is-the-1-online-app-in-pakistan",
        "href": "/blog-post/learn-why-markaz-is-the-1-online-app-in-pakistan",
        "image": "/static-pages/blog-images/blog_237ad97aaaf4.webp",
        "category": "Company",
        "date": "31 Oct 2024",
        "title": "Why Markaz Is the #1 Online App in Pakistan (2026)",
        "summary": "Discover why Markaz is Pakistan's #1 online app, empowering entrepreneurs with over 150,000 products for hassle-free reselling and dropshipping."
      },
      {
        "slug": "increase-profit-margin-for-your-business",
        "href": "/blog-post/increase-profit-margin-for-your-business",
        "image": "/static-pages/blog-images/blog_f823ba8c8dd2.webp",
        "category": "Company",
        "date": "24 Oct 2024",
        "title": "6 Ways to Increase Profit Margin for Your Business",
        "summary": "Increase your profit margin with these 6 effective strategies, focusing on cost reduction, pricing adjustments, and operational efficiency."
      },
      {
        "slug": "why-selling-on-markaz-makes-more-sense-than-selling-on-daraz",
        "href": "/blog-post/why-selling-on-markaz-makes-more-sense-than-selling-on-daraz",
        "image": "/static-pages/blog-images/blog_3b112324b411.webp",
        "category": "Company",
        "date": "22 Oct 2024",
        "title": "Why Selling on Markaz Makes More Sense Than Selling on Daraz?",
        "summary": "Unveil why Markaz beats Daraz for sellers. Discover the advantages that make it the preferred choice."
      },
      {
        "slug": "brand-identity",
        "href": "/blog-post/brand-identity",
        "image": "/static-pages/blog-images/blog_6234c6548cdc.webp",
        "category": "Company",
        "date": "28 Sep 2024",
        "title": "6 Ways to Design Brand Identity to Stand Out From the Competition",
        "summary": "Discover 6 effective ways to design a standout brand identity! Learn key strategies for visual elements, messaging, and audience connection."
      },
      {
        "slug": "ease-of-doing-business",
        "href": "/blog-post/ease-of-doing-business",
        "image": "/static-pages/blog-images/blog_a58fbd612413.webp",
        "category": "Company",
        "date": "28 Sep 2024",
        "title": "Best 5 Ways Tech Has Made Ease of Doing Business",
        "summary": "Discover the top 5 ways technology has simplified business operations, enhancing efficiency, communication, and customer engagement for success."
      },
      {
        "slug": "facebook-page-for-business",
        "href": "/blog-post/facebook-page-for-business",
        "image": "/static-pages/blog-images/blog_bf65ad80f5ba.webp",
        "category": "Company",
        "date": "28 Sep 2024",
        "title": "How to create a new Facebook Page for Business (Ultimate Guide)",
        "summary": "Facebook business pages can be created easily and can be customized with pictures, page roles, and business hours."
      },
      {
        "slug": "llc-or-dba",
        "href": "/blog-post/llc-or-dba",
        "image": "/static-pages/blog-images/blog_21916865ea8b.webp",
        "category": "Company",
        "date": "28 Sep 2024",
        "title": "LLC or DBA? Differences and Benefits Explained",
        "summary": "Explore the key differences between LLCs and DBAs, including liability protection and tax benefits, to determine the best choice for your business."
      },
      {
        "slug": "paise-kamane-wala-app-pakistani",
        "href": "/blog-post/paise-kamane-wala-app-pakistani",
        "image": "/static-pages/blog-images/blog_dc1672a9c495.webp",
        "category": "Company",
        "date": "27 Sep 2024",
        "title": "Paise Kamane Wala App Pakistani (Markaz Review)",
        "summary": "Markaz App se ghar baithe paise kamaein! Social reselling platform. Koi investment nahin. Flexible hours."
      }
    ]
  },
  {
    "title": "Books",
    "moreLabel": "View all 14 →",
    "moreHref": "/blog-post/category/books",
    "posts": [
      {
        "slug": "art-supplies-and-stationery-for-beginners",
        "href": "/blog-post/art-supplies-and-stationery-for-beginners",
        "image": "/static-pages/blog-images/blog_d1f7d4fd5348.png",
        "category": "Books",
        "date": "13 Jul 2026",
        "title": "Starting to Draw or Paint? The Beginner's Art Supply Guide for Pakistan",
        "summary": "The art supplies actually worth buying as a beginner — sketching, watercolour and calligraphy starter kits without overspending, all with COD across Pakistan."
      },
      {
        "slug": "study-skills-books-and-exam-preparation-guide",
        "href": "/blog-post/study-skills-books-and-exam-preparation-guide",
        "image": "/static-pages/blog-images/blog_a168bbb4e256.png",
        "category": "Books",
        "date": "12 Jul 2026",
        "title": "How Toppers Study: Books and Techniques for Exam Season in Pakistan",
        "summary": "Study techniques that survive exam season — spaced repetition, past-paper strategy and the learning books and stationery that support them, with COD delivery."
      },
      {
        "slug": "best-biographies-and-autobiographies-to-read",
        "href": "/blog-post/best-biographies-and-autobiographies-to-read",
        "image": "/static-pages/blog-images/blog_6fe66609c8ad.png",
        "category": "Books",
        "date": "11 Jul 2026",
        "title": "The Best Biographies and Autobiographies to Read in Pakistan",
        "summary": "From Shahab Nama to sports and science lives — the biographies worth your shelf space, and where to buy them online in Pakistan with cash on delivery."
      },
      {
        "slug": "urdu-short-stories-manto-and-beyond",
        "href": "/blog-post/urdu-short-stories-manto-and-beyond",
        "image": "/static-pages/blog-images/blog_9de6e4db1f54.png",
        "category": "Books",
        "date": "10 Jul 2026",
        "title": "Manto and Beyond: The Urdu Short Story Collections Everyone Should Read",
        "summary": "Saadat Hasan Manto, Ismat Chughtai, Krishan Chander and the afsana tradition — the short story collections that define Urdu prose, with COD across Pakistan."
      },
      {
        "slug": "best-books-on-pakistan-history-and-politics",
        "href": "/blog-post/best-books-on-pakistan-history-and-politics",
        "image": "/static-pages/blog-images/blog_aec4632fb0c3.png",
        "category": "Books",
        "date": "3 Jul 2026",
        "title": "The Best Books on Pakistan's History and Politics",
        "summary": "From Jinnah of Pakistan to Shahab Nama — the books that explain how Pakistan came to be and how it works, with COD delivery from the History shelf on Markaz."
      },
      {
        "slug": "how-to-build-a-reading-habit-in-pakistan",
        "href": "/blog-post/how-to-build-a-reading-habit-in-pakistan",
        "image": "/static-pages/blog-images/blog_fb1242000f51.png",
        "category": "Books",
        "date": "3 Jul 2026",
        "title": "How to Actually Build a Reading Habit (When Your Phone Is Right There)",
        "summary": "A practical system for reading more books in Pakistan — the 10-page rule, phone-distance tricks, what to read first, and building a shelf with COD delivery."
      },
      {
        "slug": "essential-islamic-books-for-every-home",
        "href": "/blog-post/essential-islamic-books-for-every-home",
        "image": "/static-pages/blog-images/blog_96e6d6b34d8f.png",
        "category": "Books",
        "date": "3 Jul 2026",
        "title": "Essential Islamic Books for Every Pakistani Home",
        "summary": "Seerah, hadith collections, tafseer and Islamic books for kids — building a home library of the essentials, delivered with COD across Pakistan."
      },
      {
        "slug": "urdu-poetry-books-guide-jaun-elia-and-beyond",
        "href": "/blog-post/urdu-poetry-books-guide-jaun-elia-and-beyond",
        "image": "/static-pages/blog-images/blog_b03ff4a5d24f.png",
        "category": "Books",
        "date": "3 Jul 2026",
        "title": "Jaun Elia and Beyond: The Urdu Poetry Books Worth Owning",
        "summary": "From Jaun Elia's Shayad to Faiz, Ghalib and Parveen Shakir — the Urdu poetry collections every shelf needs, and where to buy them online in Pakistan."
      }
    ]
  },
  {
    "title": "Case Study",
    "moreLabel": "",
    "moreHref": "",
    "posts": [
      {
        "slug": "online-jobs-in-pakistan",
        "href": "/blog-post/online-jobs-in-pakistan",
        "image": "/static-pages/blog-images/blog_5e60c7cad61b.webp",
        "category": "Case Study",
        "date": "5 Oct 2024",
        "title": "Online Jobs in Pakistan: Work & Earn From Home (2026)",
        "summary": "Explore the thriving world of online jobs in Pakistan! Find work-from-home & freelance opportunities for 2024!"
      },
      {
        "slug": "buyer-persona-definition",
        "href": "/blog-post/buyer-persona-definition",
        "image": "/static-pages/blog-images/blog_12858cf66dd6.webp",
        "category": "Case Study",
        "date": "28 Sep 2024",
        "title": "What is a Buyer Persona and How Do You Build One?",
        "summary": "A buyer persona is a semi-fictional representation of your ideal customer, based on market research and real data."
      },
      {
        "slug": "diversify-products",
        "href": "/blog-post/diversify-products",
        "image": "/static-pages/blog-images/blog_005d64dfd2b2.png",
        "category": "Case Study",
        "date": "28 Sep 2024",
        "title": "Why Diversify Products? Economies of Scope Explained",
        "summary": "Diversifying your products can be a cost-effective way to improve your business."
      },
      {
        "slug": "lean-thinking",
        "href": "/blog-post/lean-thinking",
        "image": "/static-pages/blog-images/blog_6efbe9c92f98.webp",
        "category": "Case Study",
        "date": "28 Sep 2024",
        "title": "How Lean Thinking Can Benefit Your Business",
        "summary": "Discover how lean thinking can streamline your business processes, reduce waste, and enhance efficiency for sustainable growth and success."
      },
      {
        "slug": "impact-of-inflation",
        "href": "/blog-post/impact-of-inflation",
        "image": "/static-pages/blog-images/blog_3479876170ed.webp",
        "category": "Case Study",
        "date": "28 Sep 2024",
        "title": "Tips And Advice On Managing The Impact Of Inflation On Your Small Business",
        "summary": "Don't let inflation impact your small business -- read these tips for ways to mitigate its effects!"
      },
      {
        "slug": "market-trends",
        "href": "/blog-post/market-trends",
        "image": "/static-pages/blog-images/blog_29dfdf913cf4.webp",
        "category": "Case Study",
        "date": "27 Sep 2024",
        "title": "Market Trends all Entrepreneurs Should Know",
        "summary": "Stay ahead with vital market trends for entrepreneurs. Gain insights for informed business decisions."
      },
      {
        "slug": "mobile-payment",
        "href": "/blog-post/mobile-payment",
        "image": "/static-pages/blog-images/blog_ea25ae0af457.webp",
        "category": "Case Study",
        "date": "27 Sep 2024",
        "title": "Mobile Payments in Pakistan: Everything You Need to Know",
        "summary": "Secure and convenient mobile payments in Pakistan: everything you need to know for your business or personal needs."
      },
      {
        "slug": "women-owned-businesses",
        "href": "/blog-post/women-owned-businesses",
        "image": "/static-pages/blog-images/blog_9407ac97a2dc.webp",
        "category": "Case Study",
        "date": "27 Sep 2024",
        "title": "The Importance Of Women owned businesses For Pakistan's Economy",
        "summary": "The Importance Of Women owned businesses For Pakistan's Economy."
      }
    ]
  },
  {
    "title": "Product",
    "moreLabel": "",
    "moreHref": "",
    "posts": [
      {
        "slug": "best-slippers-for-men-in-pakistan",
        "href": "/blog-post/best-slippers-for-men-in-pakistan",
        "image": "/static-pages/blog-images/blog_a6a348cd624b.jpeg",
        "category": "Product",
        "date": "28 Sep 2024",
        "title": "20 Best Slippers for Men in Pakistan for 2026",
        "summary": "Find men's slippers that balance comfort and style, ideal for lounging or stepping out in fashion."
      },
      {
        "slug": "developing-new-products",
        "href": "/blog-post/developing-new-products",
        "image": "/static-pages/blog-images/blog_5ef13a096adb.webp",
        "category": "Product",
        "date": "28 Sep 2024",
        "title": "The 7 Key Steps to Product Development",
        "summary": "Developing a new product isn't easy, but with the right resources and guidance, you can make it happen."
      },
      {
        "slug": "find-a-supplier",
        "href": "/blog-post/find-a-supplier",
        "image": "/static-pages/blog-images/blog_c332598dfa3e.webp",
        "category": "Product",
        "date": "28 Sep 2024",
        "title": "How to Find a Supplier for Your Product",
        "summary": "Find a reliable product supplier. Streamline sourcing with essential steps for successful partnerships."
      },
      {
        "slug": "inventory-optimization",
        "href": "/blog-post/inventory-optimization",
        "image": "/static-pages/blog-images/blog_b71acffd1c14.webp",
        "category": "Product",
        "date": "28 Sep 2024",
        "title": "5 Reasons Why Regular Inventory Optimization Is Important",
        "summary": "Discover 5 key reasons why regular inventory optimization is vital for improving cash flow, customer satisfaction, and operational efficiency."
      },
      {
        "slug": "best-nose-rings-in-pakistan",
        "href": "/blog-post/best-nose-rings-in-pakistan",
        "image": "/static-pages/blog-images/blog_7523c56cd28b.webp",
        "category": "Product",
        "date": "26 Sep 2024",
        "title": "30 Best Nose Rings In Pakistan",
        "summary": "Explore Pakistan's top 30 nose rings, blending traditional and contemporary styles in our curated selection"
      },
      {
        "slug": "best-pakistani-dupattas-for-women-in-pakistan",
        "href": "/blog-post/best-pakistani-dupattas-for-women-in-pakistan",
        "image": "/static-pages/blog-images/blog_b9b3a4b617b4.webp",
        "category": "Product",
        "date": "26 Sep 2024",
        "title": "40 Best Pakistani Dupattas for Women in Pakistan",
        "summary": "Explore diverse Pakistani Dupattas at Markaz, perfect for traditional or elegant outfits."
      },
      {
        "slug": "accounts-receivables-definition",
        "href": "/blog-post/accounts-receivables-definition",
        "image": "/static-pages/blog-images/blog_bff905935cdd.png",
        "category": "Product",
        "date": "26 Sep 2024",
        "title": "Accounts Receivables Definition and Explanation for Online Sellers",
        "summary": "Understanding what constitutes an account receivable can help determine which payment methods are best for business."
      }
    ]
  },
  {
    "title": "Growth",
    "moreLabel": "",
    "moreHref": "",
    "posts": [
      {
        "slug": "cro-strategy",
        "href": "/blog-post/cro-strategy",
        "image": "/static-pages/blog-images/blog_04f55c5c3b4c.jpeg",
        "category": "Growth",
        "date": "28 Sep 2024",
        "title": "How to Develop a CRO Strategy to Grow Your Online Business",
        "summary": "Learn how to develop a Conversion Rate Optimization (CRO) strategy to boost your online business! Discover tips to enhance user experience and drive sales."
      },
      {
        "slug": "business-plan",
        "href": "/blog-post/business-plan",
        "image": "/static-pages/blog-images/blog_e272f6f99767.jpeg",
        "category": "Growth",
        "date": "28 Sep 2024",
        "title": "How to Write a Perfect Business Plan in 9 Steps",
        "summary": "Craft the perfect business plan in 9 steps. Roadmap to success."
      },
      {
        "slug": "best-way-to-organize-a-warehouse",
        "href": "/blog-post/best-way-to-organize-a-warehouse",
        "image": "/static-pages/blog-images/blog_2b8eac3082e8.jpeg",
        "category": "Growth",
        "date": "28 Sep 2024",
        "title": "What is the Best Way to Organize A Warehouse",
        "summary": "Optimize your warehouse's efficiency with the ultimate organization method. Streamline operations today."
      },
      {
        "slug": "earn-money-from-youtube-views",
        "href": "/blog-post/earn-money-from-youtube-views",
        "image": "/static-pages/blog-images/blog_017a73f891c7.webp",
        "category": "Growth",
        "date": "28 Sep 2024",
        "title": "How to Earn Money from YouTube Views in Pakistan (2026)",
        "summary": "Maximize Your Earnings: Monetizing YouTube Views Through Advertisements for Lucrative Online Income"
      },
      {
        "slug": "instagram-followers",
        "href": "/blog-post/instagram-followers",
        "image": "/static-pages/blog-images/blog_0769d5b46238.webp",
        "category": "Growth",
        "date": "28 Sep 2024",
        "title": "8 Ways to Grow on Instagram and Increase Your Followers",
        "summary": "Unleash your potential, gain followers, and experience the thrill of success with 8 powerful strategies."
      },
      {
        "slug": "growth-tool-for-online-selling",
        "href": "/blog-post/growth-tool-for-online-selling",
        "image": "/static-pages/blog-images/blog_5dcde6eeddc5.webp",
        "category": "Growth",
        "date": "28 Sep 2024",
        "title": "How to Use Emotional Persuasion as a Growth Tool for Online Selling",
        "summary": "Unlock selling growth: emotional persuasion strategies to engage customers deeply. Master the art!"
      }
    ]
  }
];
