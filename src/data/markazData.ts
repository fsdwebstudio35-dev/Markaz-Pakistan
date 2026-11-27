export interface CategoryItem {
  label: string;
  urLabel: string;
  image: string;
  slug: string;
}

export interface OccasionItem {
  label: string;
  urLabel: string;
  bg: string;
  text: string;
  border: string;
  category: string;
}

export interface ProductItem {
  id: string;
  title: string;
  price: string;
  priceNum: number;
  oldPrice?: string | null;
  discount?: string | null;
  image: string;
  rating?: string | null;
  sold?: string | null;
  category: string;
  source: 'pakistan' | 'china';
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const CATEGORIES: CategoryItem[] = [
  { label: 'Cosmetics', urLabel: 'کاسمیٹکس', image: '/categoryIcons/7.webp', slug: 'Cosmetics' },
  { label: "Women's Unstitched", urLabel: 'خواتین ان سٹچڈ', image: '/categoryIcons/1.webp', slug: "Women's Unstitched" },
  { label: "Women's Stitched", urLabel: 'خواتین سٹچڈ', image: '/categoryIcons/10.webp', slug: "Women's Stitched" },
  { label: 'Kids Clothing', urLabel: 'بچوں کے کپڑے', image: '/categoryIcons/3.webp', slug: 'Kids Clothing' },
  { label: 'Jewellery', urLabel: 'جیولری', image: '/categoryIcons/13.webp', slug: 'Jewellery' },
  { label: 'Electronics', urLabel: 'الیکٹرانکس', image: '/categoryIcons/22.webp', slug: 'Electronics' },
  { label: "Women's Handbags", urLabel: 'خواتین ہینڈ بیگز', image: '/categoryIcons/8.webp', slug: "Women's Handbags" },
  { label: 'Shoes', urLabel: 'جوتے', image: '/categoryIcons/27.webp', slug: 'Shoes' },
  { label: 'Perfumes', urLabel: 'پرفیومز', image: '/categoryIcons/32.webp', slug: 'Perfumes' },
];

export const OCCASIONS: OccasionItem[] = [
  {
    label: 'Eid edit',
    urLabel: 'عید ایڈٹ',
    bg: 'bg-[#FFF1F2]',
    text: 'text-[#BE123C]',
    border: 'border-[#FECDD3]',
    category: "Women's Unstitched",
  },
  {
    label: 'Wedding ready',
    urLabel: 'شادی کی تیاری',
    bg: 'bg-[#FCE7F3]',
    text: 'text-[#9D174D]',
    border: 'border-[#FBCFE8]',
    category: "Women's Stitched",
  },
  {
    label: 'Office looks',
    urLabel: 'آفس لکس',
    bg: 'bg-[#EFF6FF]',
    text: 'text-[#1D4ED8]',
    border: 'border-[#BFDBFE]',
    category: "Women's Stitched",
  },
  {
    label: 'Daily wear',
    urLabel: 'روزمرہ لباس',
    bg: 'bg-[#EEF2FF]',
    text: 'text-[#3730A3]',
    border: 'border-[#C7D2FE]',
    category: "Women's Unstitched",
  },
  {
    label: 'Glow-up',
    urLabel: 'گلو اپ',
    bg: 'bg-[#F5F3FF]',
    text: 'text-[#6D28D9]',
    border: 'border-[#DDD6FE]',
    category: 'Cosmetics',
  },
  {
    label: 'Gift mode',
    urLabel: 'تحفہ موڈ',
    bg: 'bg-[#ECFDF5]',
    text: 'text-[#047857]',
    border: 'border-[#A7F3D0]',
    category: 'Perfumes',
  },
];

export const MELA_SPONSORED_PRODUCTS: ProductItem[] = [
  {
    id: '694173',
    title: 'Green Floral Linen Maxi Dress Winter Wear',
    price: 'PKR 3,999',
    priceNum: 3999,
    oldPrice: '5,069',
    image: '/markaz-cdn/1771-95-MZ1771200007LASE-694173001-product-5.webp',
    rating: '5.0',
    category: "Women's Stitched",
    source: 'pakistan',
    href: '/shop',
  },
  {
    id: '731551',
    title: 'Multicolor Hair Catcher - 4 Pcs for Effortless Drain Protection',
    price: 'PKR 820',
    priceNum: 820,
    image: '/markaz-cdn/1771-230-731551-product-1.webp',
    rating: '5.0',
    category: 'Kitchenware',
    source: 'pakistan',
    href: '/shop/product/multicolor-hair-catcher-4-pcs-for-effortless-drain-protection/731551',
  },
  {
    id: '100000017',
    title: 'Wireless Bluetooth Keyboard with Colorful Silicone Cover',
    price: 'PKR 1,086',
    priceNum: 1086,
    image: '/markaz-cdn/646749595163_Image.webp',
    rating: '5.0',
    category: 'Electronics',
    source: 'pakistan',
    href: '/shop/product/wireless-bluetooth-keyboard-with-colorful-silicone-cover/100000017',
  },
  {
    id: '100000049',
    title: 'Solar Portable Power Bank with Compass',
    price: 'PKR 3,118',
    priceNum: 3118,
    image: '/markaz-cdn/624606798549_Image.webp',
    rating: '5.0',
    category: 'Electronics',
    source: 'pakistan',
    href: '/shop/product/solar-portable-power-bank-with-compass/100000049',
  },
  {
    id: '100000050',
    title: 'Fashion Texture Pleated Shoulder Crossbody Bag Beige 2022',
    price: 'PKR 2,015',
    priceNum: 2015,
    oldPrice: '2,879',
    discount: '-31%',
    image: '/markaz-cdn/668477006598_Image.webp',
    rating: '5.0',
    category: "Women's Handbags",
    source: 'pakistan',
    href: '/shop/product/fashion-texture-pleated-shoulder-crossbody-bag-beige-2022/100000050',
  },
  {
    id: '100000062',
    title: 'Cute Pink Purple & Blue Bracelet Set for Kids',
    price: 'PKR 1,768',
    priceNum: 1768,
    oldPrice: '2,526',
    discount: '-31%',
    image: '/markaz-cdn/681542856349_Image.webp',
    rating: '5.0',
    category: 'Jewellery',
    source: 'pakistan',
    href: '/shop/product/cute-pink-purple-blue-bracelet-set-for-kids/100000062',
  },
  {
    id: '100000073',
    title: 'Black Retro Crossbody Bag for Women 2024',
    price: 'PKR 2,612',
    priceNum: 2612,
    oldPrice: '3,731',
    discount: '-30%',
    image: '/markaz-cdn/858609208037_Image.webp',
    rating: '5.0',
    category: "Women's Handbags",
    source: 'pakistan',
    href: '/shop/product/black-retro-crossbody-bag-for-women-2024/100000073',
  },
  {
    id: '100000088',
    title: 'Octopus Suction Cup 2cm Extra Large for Tablets',
    price: 'PKR 1,040',
    priceNum: 1040,
    oldPrice: '1,486',
    discount: '-31%',
    image: '/markaz-cdn/597483927487_Image.webp',
    rating: '5.0',
    category: 'Electronics',
    source: 'pakistan',
    href: '/shop/product/octopus-suction-cup-2cm-extra-large-for-tablets/100000088',
  },
  {
    id: '100000109',
    title: "Red Golden Tassel Women's Shoulder Bag",
    price: 'PKR 944',
    priceNum: 944,
    image: '/markaz-cdn/634115900445_Image.webp',
    rating: '5.0',
    category: "Women's Handbags",
    source: 'pakistan',
    href: '/shop/product/red-golden-tassel-womens-shoulder-bag/100000109',
  },
  {
    id: '100000111',
    title: 'New Cocosiliya Coco Miss Women Perfume 50ml Long Lasting',
    price: 'PKR 1,468',
    priceNum: 1468,
    image: '/markaz-cdn/china_733518674812.png',
    rating: '5.0',
    category: 'Perfumes',
    source: 'pakistan',
    href: '/shop/product/new-cocosiliya-coco-miss-women-perfume-50ml-long-lasting/100000111',
  },
];

export const CHINA_TRENDING_PRODUCTS: ProductItem[] = [
  {
    id: '890095256459',
    title: "Shoes Women's Sports Shoes Women's Fashion Soft Sole Thick Sole Breathable Lightweight Easiest for Match Mountaineering Casual Shoes Temu Cross-Border Dropshipping",
    price: 'PKR 4,011',
    priceNum: 4011,
    image: '/markaz-cdn/890095256459_Image.webp',
    sold: '244 sold',
    category: 'Shoes',
    source: 'china',
    href: '/china',
  },
  {
    id: '738026063940',
    title: 'Huaqiangbei High-Quality Pro4 Fourth-Generation Dual-Ear In-Ear Ultra-Long Battery Life True Wireless Bluetooth Earphones Manufacturer Wholesale',
    price: 'PKR 1,158',
    priceNum: 1158,
    image: '/markaz-cdn/738026063940_Image.webp',
    sold: '8.9k sold',
    category: 'Electronics',
    source: 'china',
    href: '/china/huaqiangbei-high-quality-pro4-fourth-generation-dual-ear/738026063940',
  },
  {
    id: '967052439202',
    title: 'Cross-Border Hy300Pro Same-Screen Version Portable Mini Home High-Definition Projector Barrel Projector Factory Youtube',
    price: 'PKR 7,922',
    priceNum: 7922,
    image: '/markaz-cdn/MainImageimage_1.webp',
    sold: '2.3k sold',
    category: 'Electronics',
    source: 'china',
    href: '/china/hy300pro-same-screen-version-portable-mini-home-high/967052439202',
  },
  {
    id: '652031835602',
    title: 'Men Grey Velvet Padded Winter Jacket with Collar',
    price: 'PKR 3,909',
    priceNum: 3909,
    image: '/markaz-cdn/652031835602_Image.webp',
    sold: '4 sold',
    category: "Men's Stitched",
    source: 'china',
    href: '/china/men-grey-velvet-padded-winter-jacket-with-collar/652031835602',
  },
  {
    id: '1066104915159',
    title: 'M15 Sliding Cover Digital Camera HD Video Camera Campus Photo and Video CCD Camera Student Gift',
    price: 'PKR 10,152',
    priceNum: 10152,
    image: '/markaz-cdn/1066104915159_Image.webp',
    sold: '189 sold',
    category: 'Electronics',
    source: 'china',
    href: '/china/m15-sliding-cover-digital-camera-hd-video-camera-campus/1066104915159',
  },
  {
    id: '930618777588',
    title: "Children's Alloy Car for Boys on Children's Day, High-Speed Four-Wheel Drive Metal Off-Road Remote Control Car, Rechargeable Remote Control Car, Climbing Car",
    price: 'PKR 2,777',
    priceNum: 2777,
    image: '/markaz-cdn/930618777588_Image.webp',
    sold: '438 sold',
    category: 'Kids Clothing',
    source: 'china',
    href: '/china/childrens-alloy-car-for-boys-on-childrens-day/930618777588',
  },
  {
    id: '908251612022',
    title: 'Multi-Function Electric Hair Clipper with Oil & Cleaning Brush',
    price: 'PKR 897',
    priceNum: 897,
    image: '/markaz-cdn/908251612022_Image.webp',
    sold: '613 sold',
    category: 'Electronics',
    source: 'china',
    href: '/china/multi-function-electric-hair-clipper-with-oil-cleaning-brush/908251612022',
  },
  {
    id: '524761489776',
    title: "Women's Adjustable Mesh Waist Cincher, 25 cm, 6-Row Hooks",
    price: 'PKR 1,081',
    priceNum: 1081,
    image: '/markaz-cdn/524761489776_Image_en.webp',
    sold: '2.3k sold',
    category: "Women's Stitched",
    source: 'china',
    href: '/china/womens-adjustable-mesh-waist-cincher-25-cm-6-row-hooks/524761489776',
  },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: '665690',
    title: "Men's Brown Wash & Wear Plain Suit with Wool Shawl",
    price: 'PKR 2,910',
    priceNum: 2910,
    image: '/markaz-cdn/1492-70-665690-product-1.webp',
    rating: '5.0',
    category: "Men's Stitched",
    source: 'pakistan',
    href: '/shop',
  },
  {
    id: '680781',
    title: 'Men’s Unstitched Wool Plain Suit',
    price: 'PKR 1,769',
    priceNum: 1769,
    image: '/markaz-cdn/1492-20-680781-product-1.webp',
    rating: '5.0',
    category: "Men's Stitched",
    source: 'pakistan',
    href: '/shop/product/men-s-unstitched-wool-plain-suit/680781',
  },
  {
    id: '680782',
    title: 'Men’s Unstitched Wool Plain Suit',
    price: 'PKR 1,769',
    priceNum: 1769,
    image: '/markaz-cdn/1492-20-680782-product-1.webp',
    rating: '5.0',
    category: "Men's Stitched",
    source: 'pakistan',
    href: '/shop/product/men-s-unstitched-wool-plain-suit/680782',
  },
  {
    id: '726000',
    title: 'Black Noise-Cancelling AirPods Pro Max Charging Case',
    price: 'PKR 2,020',
    priceNum: 2020,
    image: '/markaz-cdn/2429-86-726000-product-1.webp',
    rating: '5.0',
    category: 'Electronics',
    source: 'pakistan',
    href: '/shop/product/black-noise-cancelling-airpods-pro-max-charging-case/726000',
  },
  {
    id: '726563',
    title: 'Bluetooth 5.3 Speaker with MP3 Function, 1 Pack',
    price: 'PKR 1,270',
    priceNum: 1270,
    image: '/markaz-cdn/2429-86-726563-product-1.webp',
    rating: '5.0',
    category: 'Electronics',
    source: 'pakistan',
    href: '/shop/product/bluetooth-5-3-speaker-with-mp3-function-1-pack/726563',
  },
  {
    id: '726565',
    title: 'Mini M11 Earbuds Black Battery Fast Charge',
    price: 'PKR 750',
    priceNum: 750,
    image: '/markaz-cdn/2429-86-726565-product-1.webp',
    rating: '5.0',
    category: 'Electronics',
    source: 'pakistan',
    href: '/shop/product/mini-m11-earbuds-black-battery-fast-charge/726565',
  },
  {
    id: '726567',
    title: 'White Wireless Earbuds with Charging Case & Fast Charge',
    price: 'PKR 2,370',
    priceNum: 2370,
    image: '/markaz-cdn/2429-86-726567-product-2.webp',
    rating: '5.0',
    category: 'Electronics',
    source: 'pakistan',
    href: '/shop/product/white-wireless-earbuds-with-charging-case-fast-charge/726567',
  },
  {
    id: '783501',
    title: 'Crystal time Watch black ',
    price: 'PKR 3,569',
    priceNum: 3569,
    image: '/markaz-cdn/1609-284-MZ1609201019ASCN-783501001-product-1.webp',
    rating: '5.0',
    category: 'Jewellery',
    source: 'pakistan',
    href: '/shop/product/crystal-time-watch-black/783501',
  },
  {
    id: '783534',
    title: 'Zalvion iced out watch ',
    price: 'PKR 3,569',
    priceNum: 3569,
    image: '/markaz-cdn/1609-284-MZ1609201025ASCN-783534001-product-1.webp',
    rating: '5.0',
    category: 'Jewellery',
    source: 'pakistan',
    href: '/shop/product/zalvion-iced-out-watch/783534',
  },
  {
    id: '783551',
    title: 'Gold watch with coloured gems ',
    price: 'PKR 769',
    priceNum: 769,
    image: '/markaz-cdn/1609-133-MZ1609201039ASCN-783551001-product-1.webp',
    rating: '5.0',
    category: 'Jewellery',
    source: 'pakistan',
    href: '/shop/product/gold-watch-with-coloured-gems/783551',
  },
];

export const ALL_PRODUCTS: ProductItem[] = [
  ...MELA_SPONSORED_PRODUCTS,
  ...CHINA_TRENDING_PRODUCTS,
  ...FEATURED_PRODUCTS,
];

export const HERO_PARTICLES: Array<Record<string, string>> = [
  { top: '12%', left: '54%', width: '6px', height: '6px', '--p-dur': '10.0s', '--p-delay': '0s', '--p-op': '0.95', '--p-glow': '18px', '--p-spread': '4px', '--p-dx': '50px', '--p-dy': '0px', '--p-blink': '4.80s', '--p-blink-delay': '0.00s', '--p-floor': '0.08', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '26%', left: '50%', width: '6px', height: '6px', '--p-dur': '11.5s', '--p-delay': '2.5s', '--p-op': '0.95', '--p-glow': '16px', '--p-spread': '4px', '--p-dx': '-47px', '--p-dy': '43px', '--p-blink': '5.50s', '--p-blink-delay': '-1.30s', '--p-floor': '0.13', '--p-color': 'rgba(180,255,100,1)' },
  { top: '47%', left: '58%', width: '7px', height: '7px', '--p-dur': '13.0s', '--p-delay': '5s', '--p-op': '1', '--p-glow': '20px', '--p-spread': '5px', '--p-dx': '7px', '--p-dy': '-78px', '--p-blink': '6.20s', '--p-blink-delay': '-2.60s', '--p-floor': '0.18', '--p-color': 'rgba(255,221,120,1)' },
  { top: '62%', left: '51%', width: '5px', height: '5px', '--p-dur': '14.5s', '--p-delay': '1.5s', '--p-op': '0.85', '--p-glow': '14px', '--p-spread': '3px', '--p-dx': '56px', '--p-dy': '73px', '--p-blink': '6.90s', '--p-blink-delay': '-3.90s', '--p-floor': '0.08', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '76%', left: '56%', width: '7px', height: '7px', '--p-dur': '16.0s', '--p-delay': '6s', '--p-op': '0.95', '--p-glow': '20px', '--p-spread': '5px', '--p-dx': '-49px', '--p-dy': '-9px', '--p-blink': '7.60s', '--p-blink-delay': '-5.20s', '--p-floor': '0.13', '--p-color': 'rgba(206,255,128,1)' },
  { top: '16%', left: '4%', width: '5px', height: '5px', '--p-dur': '10.0s', '--p-delay': '3s', '--p-op': '0.95', '--p-glow': '16px', '--p-spread': '4px', '--p-dx': '54px', '--p-dy': '-34px', '--p-blink': '4.80s', '--p-blink-delay': '0.00s', '--p-floor': '0.18', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '40%', left: '3%', width: '8px', height: '8px', '--p-dur': '11.5s', '--p-delay': '1s', '--p-op': '1', '--p-glow': '22px', '--p-spread': '5px', '--p-dx': '-20px', '--p-dy': '75px', '--p-blink': '5.50s', '--p-blink-delay': '-1.30s', '--p-floor': '0.08', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '66%', left: '6%', width: '6px', height: '6px', '--p-dur': '13.0s', '--p-delay': '4.5s', '--p-op': '0.95', '--p-glow': '16px', '--p-spread': '4px', '--p-dx': '-42px', '--p-dy': '-82px', '--p-blink': '6.20s', '--p-blink-delay': '-2.60s', '--p-floor': '0.13', '--p-color': 'rgba(255,221,120,1)' },
  { top: '86%', left: '9%', width: '5px', height: '5px', '--p-dur': '14.5s', '--p-delay': '7s', '--p-op': '0.9', '--p-glow': '15px', '--p-spread': '3px', '--p-dx': '47px', '--p-dy': '17px', '--p-blink': '6.90s', '--p-blink-delay': '-3.90s', '--p-floor': '0.18', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '5%', left: '30%', width: '5px', height: '5px', '--p-dur': '16.0s', '--p-delay': '5.5s', '--p-op': '0.9', '--p-glow': '15px', '--p-spread': '3px', '--p-dx': '-59px', '--p-dy': '24px', '--p-blink': '7.60s', '--p-blink-delay': '-5.20s', '--p-floor': '0.08', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '7%', left: '63%', width: '6px', height: '6px', '--p-dur': '10.0s', '--p-delay': '2s', '--p-op': '0.95', '--p-glow': '16px', '--p-spread': '4px', '--p-dx': '33px', '--p-dy': '-71px', '--p-blink': '4.80s', '--p-blink-delay': '0.00s', '--p-floor': '0.13', '--p-color': 'rgba(180,255,100,1)' },
  { top: '4%', left: '14%', width: '4px', height: '4px', '--p-dur': '11.5s', '--p-delay': '8.5s', '--p-op': '0.85', '--p-glow': '13px', '--p-spread': '3px', '--p-dx': '28px', '--p-dy': '88px', '--p-blink': '5.50s', '--p-blink-delay': '-1.30s', '--p-floor': '0.18', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '9%', left: '45%', width: '5px', height: '5px', '--p-dur': '13.0s', '--p-delay': '3s', '--p-op': '0.9', '--p-glow': '15px', '--p-spread': '3px', '--p-dx': '-43px', '--p-dy': '-25px', '--p-blink': '6.20s', '--p-blink-delay': '-2.60s', '--p-floor': '0.08', '--p-color': 'rgba(255,221,120,1)' },
  { top: '84%', left: '34%', width: '5px', height: '5px', '--p-dur': '14.5s', '--p-delay': '8s', '--p-op': '0.9', '--p-glow': '15px', '--p-spread': '3px', '--p-dx': '62px', '--p-dy': '-14px', '--p-blink': '6.90s', '--p-blink-delay': '-3.90s', '--p-floor': '0.13', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '90%', left: '22%', width: '6px', height: '6px', '--p-dur': '16.0s', '--p-delay': '3.5s', '--p-op': '0.9', '--p-glow': '16px', '--p-spread': '4px', '--p-dx': '-45px', '--p-dy': '64px', '--p-blink': '7.60s', '--p-blink-delay': '-5.20s', '--p-floor': '0.18', '--p-color': 'rgba(206,255,128,1)' },
  { top: '88%', left: '47%', width: '5px', height: '5px', '--p-dur': '10.0s', '--p-delay': '5s', '--p-op': '0.85', '--p-glow': '14px', '--p-spread': '3px', '--p-dx': '-12px', '--p-dy': '-91px', '--p-blink': '4.80s', '--p-blink-delay': '0.00s', '--p-floor': '0.08', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '9%', left: '78%', width: '6px', height: '6px', '--p-dur': '11.5s', '--p-delay': '1s', '--p-op': '0.95', '--p-glow': '16px', '--p-spread': '4px', '--p-dx': '38px', '--p-dy': '32px', '--p-blink': '5.50s', '--p-blink-delay': '-1.30s', '--p-floor': '0.13', '--p-color': 'rgba(255,221,120,1)' },
  { top: '23%', left: '93%', width: '5px', height: '5px', '--p-dur': '13.0s', '--p-delay': '4s', '--p-op': '0.9', '--p-glow': '15px', '--p-spread': '3px', '--p-dx': '-64px', '--p-dy': '3px', '--p-blink': '6.20s', '--p-blink-delay': '-2.60s', '--p-floor': '0.18', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '50%', left: '89%', width: '7px', height: '7px', '--p-dur': '14.5s', '--p-delay': '6.5s', '--p-op': '0.95', '--p-glow': '20px', '--p-spread': '5px', '--p-dx': '55px', '--p-dy': '-55px', '--p-blink': '6.90s', '--p-blink-delay': '-3.90s', '--p-floor': '0.08', '--p-color': 'rgba(180,255,100,1)' },
  { top: '72%', left: '95%', width: '5px', height: '5px', '--p-dur': '16.0s', '--p-delay': '2.5s', '--p-op': '0.9', '--p-glow': '14px', '--p-spread': '3px', '--p-dx': '-4px', '--p-dy': '92px', '--p-blink': '7.60s', '--p-blink-delay': '-5.20s', '--p-floor': '0.13', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '85%', left: '81%', width: '6px', height: '6px', '--p-dur': '10.0s', '--p-delay': '7.5s', '--p-op': '0.9', '--p-glow': '16px', '--p-spread': '4px', '--p-dx': '-32px', '--p-dy': '-38px', '--p-blink': '4.80s', '--p-blink-delay': '0.00s', '--p-floor': '0.18', '--p-color': 'rgba(206,255,128,1)' },
  { top: '38%', left: '73%', width: '5px', height: '5px', '--p-dur': '11.5s', '--p-delay': '9s', '--p-op': '0.85', '--p-glow': '14px', '--p-spread': '3px', '--p-dx': '63px', '--p-dy': '8px', '--p-blink': '5.50s', '--p-blink-delay': '-1.30s', '--p-floor': '0.08', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '10%', left: '22%', width: '4px', height: '4px', '--p-dur': '13.0s', '--p-delay': '3.5s', '--p-op': '0.85', '--p-glow': '13px', '--p-spread': '3px', '--p-dx': '-64px', '--p-dy': '45px', '--p-blink': '6.20s', '--p-blink-delay': '-2.60s', '--p-floor': '0.13', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '16%', left: '40%', width: '4px', height: '4px', '--p-dur': '14.5s', '--p-delay': '6.5s', '--p-op': '0.85', '--p-glow': '13px', '--p-spread': '3px', '--p-dx': '20px', '--p-dy': '-90px', '--p-blink': '6.90s', '--p-blink-delay': '-3.90s', '--p-floor': '0.18', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '74%', left: '16%', width: '5px', height: '5px', '--p-dur': '16.0s', '--p-delay': '7s', '--p-op': '0.9', '--p-glow': '15px', '--p-spread': '3px', '--p-dx': '25px', '--p-dy': '43px', '--p-blink': '7.60s', '--p-blink-delay': '-5.20s', '--p-floor': '0.08', '--p-color': 'rgba(224,255,158,0.97)' },
  { top: '80%', left: '40%', width: '4px', height: '4px', '--p-dur': '10.0s', '--p-delay': '4s', '--p-op': '0.85', '--p-glow': '13px', '--p-spread': '3px', '--p-dx': '-61px', '--p-dy': '-19px', '--p-blink': '4.80s', '--p-blink-delay': '0.00s', '--p-floor': '0.13', '--p-color': 'rgba(180,255,100,1)' },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Is Markaz safe to shop on?',
    answer: 'Yes — pay cash on delivery and inspect on arrival, and every order has a 7-day return window with buyer protection.',
    defaultOpen: true,
  },
  {
    question: 'Does Markaz offer cash on delivery?',
    answer: 'Yes, across major cities including Karachi, Lahore, Islamabad, Faisalabad, Rawalpindi and Peshawar — for both local and China-sourced orders.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Local orders arrive in about 3–5 days. China factory-direct orders take roughly 10–17 days, and Markaz handles freight and customs to your door.',
  },
  {
    question: 'Is there a minimum order?',
    answer: "No — you can buy a single product. There's no minimum and no upfront cost.",
  },
  {
    question: 'Can I earn by reselling or dropshipping on Markaz?',
    answer: 'Yes. Share products, set your own margin and earn from home with no investment — through the Markaz reselling app or the dropshipping portal.',
  },
  {
    question: 'Can I shop products directly from China?',
    answer: 'Yes — browse Markaz China for factory-direct prices with cash on delivery; Markaz manages shipping and customs to your door.',
  },
];

export const POPULAR_SEARCHES = [
  { label: 'Lawn suits', category: "Women's Unstitched" },
  { label: 'Wireless earbuds', category: 'Electronics' },
  { label: "Men's watches", category: 'Jewellery' },
  { label: 'Kitchen gadgets', category: 'Kitchenware' },
  { label: 'Skincare', category: 'Cosmetics' },
  { label: 'Kids toys', category: 'Kids Clothing' },
  { label: 'Bedsheets', category: 'Bedding' },
  { label: 'Abaya', category: "Women's Stitched" },
  { label: 'Smart watches', category: 'Electronics' },
  { label: 'Phone accessories', category: 'Electronics' },
  { label: 'Perfumes', category: 'Perfumes' },
  { label: 'Shoes', category: 'Shoes' },
];
