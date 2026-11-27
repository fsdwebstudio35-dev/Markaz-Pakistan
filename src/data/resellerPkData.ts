export interface ResellerBenefitCard {
  title: string;
  description: string;
  image: string;
}

export interface ResellerFeatureItem {
  title: string;
  description: string;
  image: string;
}

export interface ResellerTestimonial {
  author: string;
  quote: string;
}

export interface ResellerFaq {
  question: string;
  answer: string;
}

export const RESELLER_TOP_CARDS: ResellerBenefitCard[] = [
  {
    title: 'Quality Products',
    description:
      'Discover over 150,000 quality products across 20+ categories at Markaz. We source directly from top manufacturers and suppliers, ensuring you get the best items at wholesale prices.',
    image: '/static-pages/images/reseller_ok.avif',
  },
  {
    title: 'Doorstep Delivery',
    description:
      'Markaz partners with the leading logistics partners, including TCS, Leopards, and PostEx, for quick and efficient deliveries to our resellers and their customers.',
    image: '/static-pages/images/reseller_ok-1.avif',
  },
  {
    title: 'Higher Earnings',
    description:
      'Resellers choose their preferred commissions and sales channels, while we ensure the fastest payouts in the industry.',
    image: '/static-pages/images/reseller_ok-2.avif',
  },
];

export const RESELLER_DETAIL_CARDS: ResellerBenefitCard[] = [
  {
    title: 'Zero investment requirement',
    description:
      'Our resellers are happy earning an income by working hard. They do not require any investment to start their business.',
    image: '/static-pages/images/savings-1-47-201.avif',
  },
  {
    title: 'Sell in your social circle',
    description:
      'Resellers leverage their network by sharing on Facebook, Instagram, Whatsapp, etc., to sell effectively.',
    image: '/static-pages/images/order-confirmed-2-3-201.avif',
  },
  {
    title: 'We make it easy by handling deliveries and cash collection',
    description:
      'Homemakers and students are busy with many things. We manage the delivery, cash on delivery processes, and guarantee quality-related returns and refunds.',
    image: '/static-pages/images/money-transfer-2-4-201.avif',
  },
];

export const RESELLER_FEATURES: ResellerFeatureItem[] = [
  {
    title: '150,000+ products',
    description:
      'Our resellers access a curated list of diverse products: clothing, home goods, appliances, Islamic items, toys, and electronics, catering to various consumer needs.',
    image:
      '/static-pages/images/web-20development-20_-20online-2c-20website-2c-20internet-2c-20www-2c-20keyboard-2c-20mouse-2c-20wheelbarrow.avif',
  },
  {
    title: 'Fastest Growing Community',
    description:
      'With 3 Million + downloads, we are the most significant and fastest-growing community of resellers in Pakistan.',
    image: '/static-pages/images/rocket-boy-26-201.avif',
  },
  {
    title: '90% Cities Covered',
    description:
      'Most comprehensive doorstep delivery network. Our logistics partners Leopards, TCS and PostEx promise the quickest delivery time.',
    image: '/static-pages/images/dream-73-201.avif',
  },
  {
    title: 'Empowering Women',
    description:
      'Only 20% of women are part of the workforce in Pakistan. With 50% + resellers being women, we empower Pakistani women to become a part of the workforce and play a role in the economy.',
    image: '/static-pages/images/daenerys-targaryen-93-201.avif',
  },
  {
    title: 'Highest Earning',
    description:
      'Our resellers earn as high as 50%, Empowering them to earn more and improve their lifestyle.',
    image: '/static-pages/images/bitcoin-46-201.avif',
  },
  {
    title: 'Loved by customers',
    description:
      '80%+ of our customers would be highly disappointed if Markaz stopped existing. Affirming our resolve to provide better services.',
    image: '/static-pages/images/money-transfer-3-18-201.avif',
  },
];

export const RESELLER_TESTIMONIALS_ROW_1: ResellerTestimonial[] = [
  {
    author: 'Maham Rangoonwala',
    quote:
      "Markaz has provided me with the tools I need to succeed in reselling. The fast delivery and quality products have helped me grow my customer base quickly. I'm grateful for this opportunity!",
  },
  {
    author: 'Sadia Malik',
    quote:
      'Joining Markaz has been a life-changing experience for me. I started with zero investment and now earn up to PKR 100,000 monthly! The product variety is impressive, and the app is super easy to use.',
  },
  {
    author: 'Maham Ali',
    quote:
      "Markaz has allowed me to tap into the Pakistani market without any upfront costs. I love the quality of the products and the support from the community. It's a great platform for anyone looking to start reselling.",
  },
  {
    author: 'Umair Khan',
    quote:
      'I was looking for a way to earn extra income, and Markaz has exceeded my expectations. The delivery system is efficient, and I appreciate the flexibility of setting my own commissions. Highly recommended!',
  },
  {
    author: 'Wali Ullah Shaikh',
    quote:
      'Markaz is a fantastic platform for new entrepreneurs. I started selling from home, and the earnings have been substantial. The logistics support is excellent, making it easy to manage my sales.',
  },
  {
    author: 'Hina Raza',
    quote:
      "I love being part of the Markaz community! The app is user-friendly, and I can access over 150,000 products. It's empowering to earn money while working from home, and the support is always there when I need it.",
  },
];

export const RESELLER_TESTIMONIALS_ROW_2: ResellerTestimonial[] = [
  {
    author: 'Kumail Khan',
    quote:
      'Markaz has revolutionized my approach to online selling. The potential to earn up to PKR 100,000 monthly is real! The variety of products ensures I can cater to my customers’ needs effectively.',
  },
  {
    author: 'Imran Syed',
    quote:
      "I started my reselling journey with Markaz, and I couldn't be happier. The platform is designed for success, and I appreciate the quick payouts. It's a great way to earn while managing my own schedule.",
  },
  {
    author: 'Aniqa Mujtaba',
    quote:
      'Markaz has made it easy for me to start my online business without any investment. The quality products and fast delivery options have helped me build trust with my customers. I highly recommend it!',
  },
  {
    author: 'Nadia Hussain',
    quote:
      'Thanks to Markaz, I can now support my family financially. The app is intuitive, and the product range is extensive. I love being part of a growing community of resellers!',
  },
  {
    author: 'Umair Usman',
    quote:
      "Markaz has simplified the reselling process for me. The app is easy to navigate, and I can manage everything from my phone. The earnings potential is great, and I'm excited about my future!",
  },
  {
    author: 'Tania Khurshid',
    quote:
      'I never thought I could start a business with zero investment, but Markaz made it possible. The support from the team is fantastic, and I love the flexibility of working from home.',
  },
];

export const RESELLER_FAQS: ResellerFaq[] = [
  {
    question: 'What is reselling?',
    answer:
      'Reselling means selling products without keeping any stock. You pick products in the Markaz app, share them with your circle on WhatsApp, Facebook or Instagram, and add your own margin. When someone orders, Markaz delivers the parcel and collects the payment.',
  },
  {
    question: 'Can I really start with zero investment?',
    answer:
      "Yes. You don't buy stock upfront — you only place an order on Markaz after your customer has confirmed theirs, so no starting capital is needed.",
  },
  {
    question: 'Is the Markaz app free?',
    answer:
      'Yes. The app is free to download and use — there is no signup or membership fee.',
  },
  {
    question: 'How do I get paid?',
    answer:
      'You set your own margin on top of the wholesale price. Markaz collects the payment from your customer on delivery, and your profit is paid out to you after the order is delivered.',
  },
  {
    question: 'Does Markaz deliver cash on delivery across Pakistan?',
    answer:
      'Yes. Orders are delivered with cash on delivery through logistics partners TCS, Leopards and PostEx, covering 90% of cities in Pakistan.',
  },
  {
    question: 'What products can I resell?',
    answer:
      'Over 150,000 products across 20+ categories — clothing, home goods, kitchenware, appliances, Islamic items, toys and electronics — all at wholesale prices.',
  },
];
