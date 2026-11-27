export interface ValuePropSection {
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageSrcSet: string;
}

export interface FeatureCardItem {
  title: string;
  description: string;
  image: string;
}

export interface TrendingCategoryCard {
  label: string;
  slug: string;
  image: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
}

export interface DropshippingFaq {
  question: string;
  answer: string;
  linkText?: string;
  linkTopic?: string;
}

export const VALUE_PROPS: ValuePropSection[] = [
  {
    title: 'Focus on Growth, Not Formalities.',
    description:
      'Forget the paperwork. Markaz Dropshipping handles the legalities, so you can sell your products internationally without the hassle:',
    bullets: [
      'We manage the legalities of international sales, allowing you to focus on marketing and sales.',
      'You can reach new customers worldwide without the burden of setting up shop in each country.',
      'Sell internationally with confidence, knowing Markaz takes care of the compliance side.',
    ],
    image: '/static-pages/images/asset-203-1.avif',
    imageSrcSet: '/static-pages/images/asset-203-1-p-500.avif 500w, /static-pages/images/asset-203-1.avif 800w',
  },
  {
    title: 'Maximize Profit, Minimize Effort',
    description:
      "Elevate your business with Markaz! We manage finances, offer competitive pricing, and provide an extensive product catalog. Expand your dropshipping empire with multiple store management. Compare 150,000+ trending products from global suppliers and add with one click. Focus on growth—we'll handle the rest.",
    bullets: [
      'Simplify Shopify store management with our platform by handling multiple stores from one account. Switch stores easily, streamline operations, and focus on growth.',
      'Monitor your profits, best-selling products, and key stats for all your stores in one dashboard.',
      'Cater to different customer segments with tailored stores in multiple countries.',
    ],
    image: '/static-pages/images/asset-203-2.avif',
    imageSrcSet: '/static-pages/images/asset-203-2-p-500.avif 500w, /static-pages/images/asset-203-2.avif 1600w',
  },
  {
    title: 'Prepaid and COD Payment Options',
    description:
      'Markaz Dropshipping offers a seamless prepaid order system. We handle payments, letting you focus on growing your business without managing upfront funds.',
    bullets: [
      'You focus on selling, let Markaz handle all payments and transfer funds to your wallet.',
      'Spend more time growing your business and less time worrying about prepaid orders and payments.',
      'Boost sales with Cash on Delivery (COD). Increase buyer confidence and encourage impulse purchases, driving more conversions for your business.',
    ],
    image: '/static-pages/images/asset-203-3.avif',
    imageSrcSet: '/static-pages/images/asset-203-3-p-500.avif 500w, /static-pages/images/asset-203-3.avif 800w',
  },
];

export const DROPSHIPPING_FEATURES: FeatureCardItem[] = [
  {
    title: 'One click Inventory Management',
    description:
      "Automate product management with Markaz's powerful import tools, easily adding products, syncing stock, and managing your entire catalog directly from our platform.",
    image: '/static-pages/images/order-confirmed-2-80-201.avif',
  },
  {
    title: 'Hands-Off Order Tracking',
    description:
      'Markaz automates parcel tracking by monitoring orders, retrieving tracking information from suppliers, and updating it directly to your Shopify store, freeing you to focus on business growth.',
    image: '/static-pages/images/marketing-campaign-78-201.avif',
  },
  {
    title: 'Hassle-Free Pre-Payments',
    description:
      'Markaz enables you to offer both prepaid and COD payment options, providing a seamless checkout experience that boosts customer conversions.',
    image: '/static-pages/images/money-jar-34-201.avif',
  },
  {
    title: 'One dashboard for all your analytics',
    description:
      "Markaz provides instant access to your Shopify store's revenue data and performance metrics, enabling data-driven decision-making at a glance.",
    image: '/static-pages/images/data-visualization-43-202.avif',
  },
  {
    title: 'Secure Earnings with Markaz Wallet',
    description:
      'Markaz wallet securely stores your profits in your operating currency, enabling direct withdrawals to your local bank account while you watch your wealth grow with each sale.',
    image: '/static-pages/images/cybersecurity-1-98-203.avif',
  },
  {
    title: 'One platform, Multiple Stores',
    description:
      'Manage all your stores from one platform, switching between them with a single click, streamlining operations and focusing on growth without multiple accounts.',
    image: '/static-pages/images/online-store-10-201.avif',
  },
];

export const TRENDING_CATEGORIES_DP: TrendingCategoryCard[] = [
  {
    label: 'Mother & Baby',
    slug: 'Kids Clothing',
    image: '/static-pages/images/img-20240820-wa0021.jpg',
  },
  {
    label: 'Home Essentials',
    slug: 'Kitchenware',
    image: '/static-pages/images/img-20240820-wa0018.jpg',
  },
  {
    label: 'Kitchenware',
    slug: 'Kitchenware',
    image: '/static-pages/images/img-20240820-wa0016.jpg',
  },
  {
    label: 'Cosmetic',
    slug: 'Cosmetics',
    image: '/static-pages/images/img-20240820-wa0019.jpg',
  },
  {
    label: 'Electronics',
    slug: 'Electronics',
    image: '/static-pages/images/img-20240820-wa0020.jpg',
  },
  {
    label: 'Kids Accessories',
    slug: 'Kids Clothing',
    image: '/static-pages/images/img-20240820-wa0017.jpg',
  },
];

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    author: 'Carmen Dela Cruz, Philippines',
    quote:
      "I can't recommend Markaz enough! The platform is easy to use, and the product sourcing is automated, which saves me so much time. Their support team is always helpful, making my dropshipping journey enjoyable.",
  },
  {
    author: 'Fatima Ali, Pakistan',
    quote:
      'I love how Markaz empowers women entrepreneurs like me. I started my business with zero investment and have already seen great returns. The logistics support is also impressive, making order fulfillment a breeze.',
  },
  {
    author: 'Nimal Perera, Sri Lanka',
    quote:
      'Markaz has opened up new opportunities for my online store. The support team is exceptional and always available, which gives me confidence in my business. I can finally focus on marketing without worrying about inventory!',
  },
  {
    author: 'Maria Santos, Philippines',
    quote:
      'I was hesitant about dropshipping initially, but Markaz made it so simple. The product selection is fantastic, and I can easily manage everything through their platform. Plus, the profit margins are generous!',
  },
  {
    author: 'Rajesh Sharma, India',
    quote:
      'Starting my dropshipping business with Markaz was a game-changer. The platform is user-friendly, and I appreciate the local suppliers, which helps me cater to my customers better. Highly recommended for anyone looking to dive into e-commerce!',
  },
  {
    author: 'Ayesha Khan, Pakistan',
    quote:
      'Markaz has transformed my dropshipping experience! The integration with Shopify was seamless, and I love the variety of products available. Their support team is always ready to help, making it easy to navigate challenges.',
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    author: 'Anil Gupta, India',
    quote:
      'Using Markaz for my dropshipping needs has been a smooth journey. The platform is well-designed, and I can easily find trending products. Their customer service is top-notch, always ready to assist with any queries.',
  },
  {
    author: 'Leah Reyes, Philippines',
    quote:
      'Markaz has made dropshipping accessible for everyone. I appreciate the local focus and the ability to set my own markup prices. It feels great to be part of a supportive community of entrepreneurs!',
  },
  {
    author: 'Saman Wickramasinghe, Sri Lanka',
    quote:
      'The Markaz platform is a breath of fresh air in the dropshipping industry. The variety of products allows me to cater to different customer preferences, and the logistics are handled efficiently.',
  },
  {
    author: 'Zainab Hussain, Pakistan',
    quote:
      "I'm thrilled with my experience using Markaz. The app is user-friendly, and I can manage my store from anywhere. Plus, the 24/7 support is a lifesaver when I have questions!",
  },
  {
    author: 'Vikram Singh, India',
    quote:
      "Markaz has simplified the dropshipping process for me. I love the curated selection of products and the ease of integration with Shopify. It's a fantastic platform for anyone looking to start an online business.",
  },
  {
    author: 'Chamara Silva, Sri Lanka',
    quote:
      'Markaz has revolutionized how I approach my online business. The extensive product catalog and reliable logistics have helped me grow my store significantly. Their commitment to customer support is truly commendable!',
  },
];

export const DROPSHIPPING_FAQS: DropshippingFaq[] = [
  {
    question: 'What is dropshipping?',
    answer:
      'Dropshipping means selling products you never keep in stock. Your customer orders from you, the supplier ships the parcel directly to them, and your profit is the difference between the supplier price and your selling price.',
  },
  {
    question: 'How much investment do I need to start?',
    answer:
      "None. Joining Markaz is free and you don't buy stock upfront — you only place an order after your customer has ordered from you.",
  },
  {
    question: 'Do I need a license to dropship in Pakistan?',
    answer:
      'Dropshipping is legal in Pakistan and you can start without a license. As your business grows, registration and tax rules can apply — see our guide:',
    linkText: 'dropshipping legal requirements in Pakistan',
    linkTopic: 'dropshipping-portal',
  },
  {
    question: 'How do returns and cash on delivery work?',
    answer:
      'Your customer can pay cash when the parcel arrives — Markaz collects the payment and handles quality-related returns and refunds, and your profit is paid out after delivery.',
  },
];
