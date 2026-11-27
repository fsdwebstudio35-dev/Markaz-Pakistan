import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, Check, Star, ArrowRight, X } from 'lucide-react';

interface AffiliateViewProps {
  onNavigateHome: () => void;
  onOpenPage: (
    page:
      | 'dropshipping'
      | 'reseller-pk'
      | 'sell-on-shopify'
      | 'sell-on-woocommerce'
      | 'export-product-data'
      | 'about'
      | 'blog-post'
      | 'affiliate'
      | 'shop'
  ) => void;
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string }) => void;
}

const TESTIMONIALS = [
  {
    author: 'Sara A.',
    handle: '@sara_pk',
    avatar: 'S',
    avatarBg: 'from-[#FF5E9A] to-[#E11D74]',
    quote: 'I made Rs. 8,000 in my first month just sharing products I already use. Super easy!',
  },
  {
    author: 'Ali K.',
    handle: '@alik_creates',
    avatar: 'A',
    avatarBg: 'from-[#02BC87] to-[#0E9F6E]',
    quote: 'The discount code commission is amazing. My followers love the deals and I earn every time.',
  },
  {
    author: 'Hira M.',
    handle: '@hira.lifestyle',
    avatar: 'H',
    avatarBg: 'from-[#A855F7] to-[#7C3AED]',
    quote: "Markaz affiliate is the most transparent program I've joined. Payments are always on time.",
  },
  {
    author: 'Usman T.',
    handle: '@usman_tech',
    avatar: 'U',
    avatarBg: 'from-[#22D3EE] to-[#0891B2]',
    quote: "Really good for micro-influencers. You don't need 100K followers to start earning.",
  },
  {
    author: 'Zara B.',
    handle: '@zarab_beauty',
    avatar: 'Z',
    avatarBg: 'from-[#FBBF24] to-[#D97706]',
    quote: 'I love that I can submit an unboxing video and earn cash AND points. Double rewards!',
  },
  {
    author: 'Ahmed R.',
    handle: '@ahmedr_vlogs',
    avatar: 'A',
    avatarBg: 'from-[#6366F1] to-[#4338CA]',
    quote: 'Claimed my first product voucher after just 2 weeks. The scratch card reveal was so fun!',
  },
];

export const AffiliateView: React.FC<AffiliateViewProps> = ({
  onOpenPage,
  onOpenCatalog,
}) => {
  const [modalMode, setModalMode] = useState<'apply' | 'login' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollTestimonials = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalMode(null);
    }, 2400);
  };

  return (
    <div dir="ltr" className="bg-white text-[#101828]">
      {/* SEC 0: Hero Section */}
      <section className="relative overflow-hidden bg-[#070A56] text-white">
        {/* Glow Orbs */}
        <span aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-80 w-80 rounded-full bg-[#8FF82E] opacity-30 blur-[90px]" />
        <span aria-hidden="true" className="pointer-events-none absolute right-[8%] -top-16 h-72 w-72 rounded-full bg-[#FF5E9A] opacity-40 blur-[90px]" />
        <span aria-hidden="true" className="pointer-events-none absolute left-[35%] top-10 h-72 w-72 rounded-full bg-[#A855F7] opacity-30 blur-[100px]" />
        <span aria-hidden="true" className="pointer-events-none absolute right-[2%] -bottom-10 h-80 w-80 rounded-full bg-[#02BC87] opacity-40 blur-[90px]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\'%3E%3Ccircle cx=\'2\' cy=\'2\' r=\'1.6\' fill=\'%23ffffff\'/%3E%3C/svg%3E")',
          }}
        />

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#8FF82E] px-4 py-1.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#07241A]">
              ✦ Markaz Affiliate Program
            </span>
            <h1 className="mt-5 text-[38px] font-black leading-[1.05] tracking-tight md:text-[64px]">
              Earn in PKR by sharing{' '}
              <span className="bg-gradient-to-r from-[#8FF82E] to-[#02BC87] bg-clip-text text-transparent">
                products Pakistan loves
              </span>{' '}
              <span className="inline-block align-middle">💚</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[48ch] text-[15px] leading-relaxed text-[#C7CCEA] md:mx-0 md:text-[17px]">
              Pakistan&apos;s cash-on-delivery marketplace pays you to refer shoppers. Share your code and content, earn cash, commission and product vouchers — no website, no inventory, no investment.
            </p>

            <ul className="mt-7 flex flex-col gap-3.5 text-start md:max-w-[430px]">
              <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                <span className="mt-px w-6 shrink-0 text-[17px] leading-none">💵</span>
                <span>Cash rewards for every approved task</span>
              </li>
              <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                <span className="mt-px w-6 shrink-0 text-[17px] leading-none">🏷️</span>
                <span>Commission on every order via your discount code</span>
              </li>
              <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                <span className="mt-px w-6 shrink-0 text-[17px] leading-none">🎁</span>
                <span>Redeem points for free product vouchers</span>
              </li>
              <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                <span className="mt-px w-6 shrink-0 text-[17px] leading-none">📦</span>
                <span>No inventory, no delivery hassle — Markaz handles it</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
              <button
                type="button"
                onClick={() => setModalMode('apply')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8FF82E] px-8 py-4 text-[16px] font-black text-[#07241A] shadow-[0_0_40px_rgba(143,248,46,0.45)] transition-transform hover:scale-[1.03] md:w-auto"
              >
                Start earning — it&apos;s free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => setModalMode('login')}
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-white/25 px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-white/10 md:w-auto"
              >
                Sign In
              </button>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-2.5 md:flex md:flex-wrap">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-2.5 py-2.5 text-center leading-tight backdrop-blur-sm md:px-4 md:text-start">
                <dt className="text-[15px] font-black text-[#8FF82E] md:text-[18px]">Free</dt>
                <dd className="text-[11px] text-[#AEB4DC]">to join</dd>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-2.5 py-2.5 text-center leading-tight backdrop-blur-sm md:px-4 md:text-start">
                <dt className="text-[15px] font-black text-[#8FF82E] md:text-[18px]">COD</dt>
                <dd className="text-[11px] text-[#AEB4DC]">in PKR</dd>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-2.5 py-2.5 text-center leading-tight backdrop-blur-sm md:px-4 md:text-start">
                <dt className="text-[15px] font-black text-[#8FF82E] md:text-[18px]">No website</dt>
                <dd className="text-[11px] text-[#AEB4DC]">needed</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Hero Image with 3 Rotated Badges */}
          <div className="relative hidden justify-center md:flex md:justify-end">
            <span
              className="absolute hidden rounded-2xl border-2 border-black/5 px-3.5 py-2 text-[13px] font-extrabold shadow-[4px_4px_0_rgba(0,0,0,0.15)] md:inline-flex -left-2 top-2 z-10 bg-[#8FF82E] text-[#07241A]"
              style={{ transform: 'rotate(-8deg)' }}
            >
              🆓 Free to join
            </span>
            <span
              className="absolute hidden rounded-2xl border-2 border-black/5 px-3.5 py-2 text-[13px] font-extrabold shadow-[4px_4px_0_rgba(0,0,0,0.15)] md:inline-flex -right-1 top-1/3 z-10 bg-[#FF5E9A] text-white"
              style={{ transform: 'rotate(7deg)' }}
            >
              💵 Paid in PKR
            </span>
            <span
              className="absolute hidden rounded-2xl border-2 border-black/5 px-3.5 py-2 text-[13px] font-extrabold shadow-[4px_4px_0_rgba(0,0,0,0.15)] md:inline-flex bottom-6 left-4 z-10 bg-white text-[#070A56]"
              style={{ transform: 'rotate(-5deg)' }}
            >
              📱 No website
            </span>

            <div className="relative w-full max-w-[440px] rotate-[2deg] overflow-hidden rounded-[28px] border-4 border-white/15 shadow-2xl">
              <img
                src="/affiliate-hero.webp"
                alt="Markaz Affiliate Program — earn in PKR"
                width={480}
                height={400}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SEC 1: Lime Green Marquee Strip */}
      <div className="relative border-y-2 border-black/10 bg-[#8FF82E] py-3 overflow-hidden">
        <div
          className="flex w-max gap-8 whitespace-nowrap"
          style={{ animation: 'mkz-marquee 25s linear infinite' }}
        >
          {[0, 1].map((copyIdx) => (
            <React.Fragment key={copyIdx}>
              <span className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                🆓 Free to join <span className="px-3 text-[#0E9F6E]">★</span>
              </span>
              <span className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                🚫 No website needed <span className="px-3 text-[#0E9F6E]">★</span>
              </span>
              <span className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                💵 Paid in PKR <span className="px-3 text-[#0E9F6E]">★</span>
              </span>
              <span className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                💸 Cash rewards <span className="px-3 text-[#0E9F6E]">★</span>
              </span>
              <span className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                🏷️ Commission on every order <span className="px-3 text-[#0E9F6E]">★</span>
              </span>
              <span className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                🎁 Free product vouchers <span className="px-3 text-[#0E9F6E]">★</span>
              </span>
              <span className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                📱 Earn from your phone <span className="px-3 text-[#0E9F6E]">★</span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* SEC 2: Who it's for */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="text-center">
          <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
            Who it&apos;s for 🙌
          </h2>
          <p className="mx-auto mt-3 max-w-[58ch] text-[15px] text-[#667085]">
            If you can share a link or make a post, you can earn with Markaz.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border-2 border-[#EAECF0] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#FF5E9A]">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl bg-[#FCE7F3]">🎥</span>
            <h3 className="mt-4 text-[17px] font-extrabold text-[#070A56]">Creators &amp; influencers</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#667085]">
              Turn followers into income with your code and content — no 100k following required.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[#EAECF0] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#02BC87]">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl bg-[#E9F7F0]">🛍️</span>
            <h3 className="mt-4 text-[17px] font-extrabold text-[#070A56]">Resellers &amp; shopkeepers</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#667085]">
              Already sell to customers? Earn extra by referring them to Markaz deals.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[#EAECF0] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#6366F1]">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl bg-[#EEF2FF]">🎓</span>
            <h3 className="mt-4 text-[17px] font-extrabold text-[#070A56]">Students &amp; home earners</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#667085]">
              Earn from your phone in your spare time — free to join, no investment.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[#EAECF0] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#FBBF24]">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl bg-[#FEF3C7]">💬</span>
            <h3 className="mt-4 text-[17px] font-extrabold text-[#070A56]">WhatsApp &amp; Facebook sellers</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#667085]">
              Share products in your groups and chats and earn on every order.
            </p>
          </div>
        </div>
      </section>

      {/* SEC 3: How it works */}
      <section className="bg-[#F6FAF8] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center">
            <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
              How it works ⚡
            </h2>
            <p className="mt-3 text-[15px] text-[#667085]">Three simple steps to start earning</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <div className="relative rounded-3xl border-2 border-[#EAECF0] bg-white p-8 text-center">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-4xl">✍️</span>
              <div className="mx-auto mt-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#070A56] text-sm font-black text-[#8FF82E]">1</div>
              <h3 className="mt-3 text-[19px] font-extrabold text-[#070A56]">Apply</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#667085]">
                Fill out the quick application form. Tell us about your platform and audience.
              </p>
            </div>

            <div className="relative rounded-3xl border-2 border-[#EAECF0] bg-white p-8 text-center">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-4xl">✅</span>
              <div className="mx-auto mt-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#070A56] text-sm font-black text-[#8FF82E]">2</div>
              <h3 className="mt-3 text-[19px] font-extrabold text-[#070A56]">Get approved</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#667085]">
                Our team reviews within 2-3 business days and sends your unique discount code.
              </p>
            </div>

            <div className="relative rounded-3xl border-2 border-[#EAECF0] bg-white p-8 text-center">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-4xl">🤑</span>
              <div className="mx-auto mt-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#070A56] text-sm font-black text-[#8FF82E]">3</div>
              <h3 className="mt-3 text-[19px] font-extrabold text-[#070A56]">Start earning</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#667085]">
                Complete tasks, share your code, earn cash and points — withdraw anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEC 4: Three ways to earn */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="text-center">
          <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
            Three ways to earn 🤑
          </h2>
          <p className="mt-3 text-[15px] text-[#667085]">Stack your income with every post you make</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#02BC87] to-[#0E9F6E] p-8 text-white shadow-xl">
            <span aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/15 blur-xl" />
            <div className="text-5xl">💸</div>
            <h3 className="mt-4 text-[20px] font-black">Cash Rewards</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
              Earn cash for every approved content submission — unboxing videos, reviews, story shoutouts, and more.
            </p>
            <div className="mt-4 inline-flex rounded-full bg-white/20 px-3.5 py-1.5 text-[12.5px] font-extrabold backdrop-blur-sm">
              Up to Rs. 500 per task
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#A855F7] to-[#7C3AED] p-8 text-white shadow-xl">
            <span aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/15 blur-xl" />
            <div className="text-5xl">🏷️</div>
            <h3 className="mt-4 text-[20px] font-black">Discount Code Commission</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
              Your personal discount code earns you a commission every time a customer uses it at checkout.
            </p>
            <div className="mt-4 inline-flex rounded-full bg-white/20 px-3.5 py-1.5 text-[12.5px] font-extrabold backdrop-blur-sm">
              Passive income on every order
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF5E9A] to-[#E11D74] p-8 text-white shadow-xl">
            <span aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/15 blur-xl" />
            <div className="text-5xl">🎁</div>
            <h3 className="mt-4 text-[20px] font-black">Product Vouchers</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
              Accumulate points from approved posts and redeem them for free product vouchers on the Markaz app.
            </p>
            <div className="mt-4 inline-flex rounded-full bg-white/20 px-3.5 py-1.5 text-[12.5px] font-extrabold backdrop-blur-sm">
              100 pts = Rs. 1,000 voucher
            </div>
          </div>
        </div>
      </section>

      {/* SEC 5: Why your referrals actually convert */}
      <section className="bg-[#070A56] py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center">
            <h2 className="text-[30px] font-black tracking-tight md:text-[42px]">
              Why your referrals actually convert 🔥
            </h2>
            <p className="mx-auto mt-3 max-w-[62ch] text-[15px] text-[#C7CCEA]">
              Markaz makes the sale easy — so the people you refer actually buy.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3 rounded-3xl border border-white/12 bg-white/[0.06] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8FF82E]/15 text-xl">💵</span>
              <div>
                <h3 className="text-[15.5px] font-extrabold text-white">Cash on delivery</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#C7CCEA]">
                  Pay on arrival in PKR — the payment method Pakistan trusts most.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-3xl border border-white/12 bg-white/[0.06] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8FF82E]/15 text-xl">🛡️</span>
              <div>
                <h3 className="text-[15.5px] font-extrabold text-white">7-day returns</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#C7CCEA]">
                  Buyer protection on every order builds instant confidence.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-3xl border border-white/12 bg-white/[0.06] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8FF82E]/15 text-xl">🏭</span>
              <div>
                <h3 className="text-[15.5px] font-extrabold text-white">Factory &amp; best prices</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#C7CCEA]">
                  Direct-from-source pricing your audience won&apos;t find cheaper.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-3xl border border-white/12 bg-white/[0.06] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8FF82E]/15 text-xl">1️⃣</span>
              <div>
                <h3 className="text-[15.5px] font-extrabold text-white">No minimum order</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#C7CCEA]">
                  Followers can buy a single product — no bulk needed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-3xl border border-white/12 bg-white/[0.06] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8FF82E]/15 text-xl">✅</span>
              <div>
                <h3 className="text-[15.5px] font-extrabold text-white">Trusted Pakistani sellers</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#C7CCEA]">
                  A curated marketplace, not random shops.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-3xl border border-white/12 bg-white/[0.06] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8FF82E]/15 text-xl">✈️</span>
              <div>
                <h3 className="text-[15.5px] font-extrabold text-white">China, handled</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#C7CCEA]">
                  Factory-direct from China in ~10–17 days — freight &amp; customs door-to-door.
                </p>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-9 max-w-[70ch] rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-3 text-center text-[13.5px] font-semibold text-[#E6E9FF]">
            📦 Cash on delivery across Karachi, Lahore, Faisalabad, Islamabad, Rawalpindi, Peshawar — and beyond.
          </p>
        </div>
      </section>

      {/* SEC 6: What affiliates say */}
      <section className="bg-[#F6FAF8] py-14 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
              What affiliates say 💚
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollTestimonials('left')}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[#475467] shadow-sm transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTestimonials('right')}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[#475467] shadow-sm transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            className="mt-8 flex gap-4 overflow-x-auto pb-4 no-scrollbar"
          >
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className="min-w-[290px] max-w-[290px] rounded-3xl border-2 border-[#EAECF0] bg-white p-6 transition-transform hover:-translate-y-1 shrink-0"
              >
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-[#344054] min-h-[64px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-2.5">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarBg} text-sm font-black text-white`}>
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#101828] m-0">{item.author}</p>
                    <p className="text-xs text-[#98A2B3] m-0">{item.handle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 7: Affiliate or reseller — which is for you? */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="text-center">
          <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
            Affiliate or reseller — which is for you? 🤔
          </h2>
          <p className="mt-3 text-[15px] text-[#667085]">
            Two free ways to earn from home with Markaz. Pick one, or do both.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[900px] gap-5 md:grid-cols-2">
          <div className="rounded-3xl border-2 p-7 border-[#02BC87] bg-gradient-to-br from-[#F0FBF6] to-white flex flex-col justify-between">
            <div>
              <span className="inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wide bg-[#02BC87] text-[#070A56]">
                You&apos;re here
              </span>
              <h3 className="mt-3 text-[24px] font-black text-[#070A56]">Affiliate</h3>
              <ul className="mt-4 space-y-2.5">
                <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                  <Check className="h-4 w-4 text-[#02BC87] mt-0.5 shrink-0" />
                  <span>Share your code &amp; content</span>
                </li>
                <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                  <Check className="h-4 w-4 text-[#02BC87] mt-0.5 shrink-0" />
                  <span>Earn cash + commission on orders</span>
                </li>
                <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                  <Check className="h-4 w-4 text-[#02BC87] mt-0.5 shrink-0" />
                  <span>Best if you already have an audience</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setModalMode('apply')}
              className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#02BC87] px-6 py-3 text-[13.5px] font-black text-[#070A56] transition-transform hover:scale-[1.03]"
            >
              Start as Affiliate
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-3xl border-2 p-7 border-[#EAECF0] bg-white flex flex-col justify-between">
            <div>
              <span className="inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wide bg-[#EEF2FF] text-[#4338CA]">
                Sibling program
              </span>
              <h3 className="mt-3 text-[24px] font-black text-[#070A56]">Reseller / Dropshipping</h3>
              <ul className="mt-4 space-y-2.5">
                <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                  <Check className="h-4 w-4 text-[#02BC87] mt-0.5 shrink-0" />
                  <span>Sell products at your own margin</span>
                </li>
                <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                  <Check className="h-4 w-4 text-[#02BC87] mt-0.5 shrink-0" />
                  <span>Markaz handles delivery &amp; COD</span>
                </li>
                <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                  <Check className="h-4 w-4 text-[#02BC87] mt-0.5 shrink-0" />
                  <span>Best if you want your own store</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onOpenPage('reseller-pk')}
              className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#070A56] px-6 py-3 text-[13.5px] font-bold text-white transition-transform hover:scale-[1.03]"
            >
              Explore reselling
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-[14px] text-[#667085]">
          <button
            type="button"
            onClick={() => onOpenPage('dropshipping')}
            className="font-bold text-[#02704D] hover:underline"
          >
            Want your own online store with no stock? Start with the dropshipping portal →
          </button>
        </p>
      </section>

      {/* SEC 8: How to get started */}
      <section className="bg-[#F6FAF8] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
              How to get started 🚀
            </h2>
            <p className="mt-3 text-[15px] text-[#667085]">Your path from application to first payout</p>

            <div className="relative mt-10">
              <div className="absolute bottom-3 left-[19px] top-3 w-1 rounded bg-[#C9E8DA]" />
              <ol className="space-y-7 ps-14 m-0 p-0 list-none">
                <li className="relative">
                  <div className="absolute -start-14 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#02BC87] text-sm font-black text-[#070A56] shadow-md">
                    1
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#070A56]">Create your account</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#667085]">
                    Sign up with your email and Pakistani mobile number.
                  </p>
                </li>
                <li className="relative">
                  <div className="absolute -start-14 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#02BC87] text-sm font-black text-[#070A56] shadow-md">
                    2
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#070A56]">Fill out the application</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#667085]">
                    Tell us your platform, follower count, and content style.
                  </p>
                </li>
                <li className="relative">
                  <div className="absolute -start-14 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#02BC87] text-sm font-black text-[#070A56] shadow-md">
                    3
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#070A56]">Wait for approval</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#667085]">
                    Our team reviews within 2-3 business days.
                  </p>
                </li>
                <li className="relative">
                  <div className="absolute -start-14 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#02BC87] text-sm font-black text-[#070A56] shadow-md">
                    4
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#070A56]">Get your dashboard</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#667085]">
                    Access tasks, your discount code, and track earnings.
                  </p>
                </li>
                <li className="relative">
                  <div className="absolute -start-14 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#02BC87] text-sm font-black text-[#070A56] shadow-md">
                    5
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#070A56]">Submit content and earn</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#667085]">
                    Post, submit the link, and get paid on approval.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* SEC 9: FAQs */}
      <section className="mx-auto max-w-[820px] px-6 py-16 md:py-24">
        <h2 className="text-center text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
          Frequently asked questions 💬
        </h2>

        <div className="mt-9 space-y-3">
          <details className="group rounded-2xl border-2 border-[#EAECF0] bg-white p-5 open:border-[#02BC87]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-[#070A56] [&::-webkit-details-marker]:hidden">
              Is it free to join the Markaz Affiliate Program?
              <ChevronDown className="h-5 w-5 shrink-0 text-[#02BC87] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">
              Yes — joining is completely free. There is no fee, no inventory to buy, and no investment required to start earning.
            </p>
          </details>

          <details className="group rounded-2xl border-2 border-[#EAECF0] bg-white p-5 open:border-[#02BC87]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-[#070A56] [&::-webkit-details-marker]:hidden">
              Do I need a website or a big following?
              <ChevronDown className="h-5 w-5 shrink-0 text-[#02BC87] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">
              No. You can earn with a WhatsApp group, a Facebook page, or a small Instagram or TikTok following. If you can share a link, you can start.
            </p>
          </details>

          <details className="group rounded-2xl border-2 border-[#EAECF0] bg-white p-5 open:border-[#02BC87]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-[#070A56] [&::-webkit-details-marker]:hidden">
              How do I earn as a Markaz affiliate?
              <ChevronDown className="h-5 w-5 shrink-0 text-[#02BC87] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">
              Three ways: cash rewards for approved content tasks, a commission whenever someone orders with your discount code, and points you can redeem for free product vouchers.
            </p>
          </details>

          <details className="group rounded-2xl border-2 border-[#EAECF0] bg-white p-5 open:border-[#02BC87]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-[#070A56] [&::-webkit-details-marker]:hidden">
              How and when do I get paid?
              <ChevronDown className="h-5 w-5 shrink-0 text-[#02BC87] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">
              Your approved earnings are tracked in your affiliate dashboard and you can withdraw them. There is no inventory or delivery for you to manage — Markaz handles fulfilment and cash on delivery.
            </p>
          </details>

          <details className="group rounded-2xl border-2 border-[#EAECF0] bg-white p-5 open:border-[#02BC87]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-[#070A56] [&::-webkit-details-marker]:hidden">
              What&apos;s the difference between the affiliate and reseller programs?
              <ChevronDown className="h-5 w-5 shrink-0 text-[#02BC87] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">
              As an affiliate you earn by referring shoppers with your code and content. As a reseller you sell products at your own margin while Markaz handles delivery and COD. Both are free — do either, or both.
            </p>
          </details>

          <details className="group rounded-2xl border-2 border-[#EAECF0] bg-white p-5 open:border-[#02BC87]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-[#070A56] [&::-webkit-details-marker]:hidden">
              Why will my audience actually buy from Markaz?
              <ChevronDown className="h-5 w-5 shrink-0 text-[#02BC87] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">
              Markaz offers cash on delivery in PKR, 7-day returns with buyer protection, factory-direct prices and no minimum order — so products are easy to trust and easy to buy across major Pakistani cities.
            </p>
          </details>
        </div>
      </section>

      {/* SEC 10: Learn More Links */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16">
        <h2 className="text-[14px] font-black uppercase tracking-wide text-[#070A56]">
          🔗 Learn more
        </h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onOpenPage('blog-post')}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E4E7EC] bg-white px-4 py-2 text-[13px] font-semibold text-[#475467] transition-all hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D]"
          >
            How to start affiliate marketing in Pakistan
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenPage('blog-post')}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E4E7EC] bg-white px-4 py-2 text-[13px] font-semibold text-[#475467] transition-all hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D]"
          >
            Affiliate marketing without investment
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenPage('blog-post')}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E4E7EC] bg-white px-4 py-2 text-[13px] font-semibold text-[#475467] transition-all hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D]"
          >
            Affiliate vs reselling in Pakistan
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenPage('shop')}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E4E7EC] bg-white px-4 py-2 text-[13px] font-semibold text-[#475467] transition-all hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D]"
          >
            Shop Markaz
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenCatalog({ source: 'china' })}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E4E7EC] bg-white px-4 py-2 text-[13px] font-semibold text-[#475467] transition-all hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D]"
          >
            Shop from China
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenPage('reseller-pk')}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E4E7EC] bg-white px-4 py-2 text-[13px] font-semibold text-[#475467] transition-all hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D]"
          >
            Start reselling
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* SEC 11: Bottom CTA Banner */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#02BC87] via-[#0E9F6E] to-[#070A56] p-10 text-center text-white shadow-2xl md:p-16">
          <span aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-[#8FF82E] opacity-30 blur-2xl" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 right-0 h-56 w-56 rounded-full bg-[#FF5E9A] opacity-30 blur-2xl" />

          <h2 className="relative text-[30px] font-black tracking-tight md:text-[44px]">
            Ready to start earning? 💸
          </h2>
          <p className="relative mx-auto mt-3 max-w-[56ch] text-[16px] text-white/90">
            Join the Markaz Affiliate Program today. Free to join, no inventory required.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setModalMode('apply')}
              className="inline-flex items-center gap-2 rounded-full bg-[#8FF82E] px-9 py-4 text-[16px] font-black text-[#07241A] shadow-[0_0_40px_rgba(143,248,46,0.5)] transition-transform hover:scale-[1.03]"
            >
              Start earning — it&apos;s free
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setModalMode('login')}
              className="inline-flex items-center rounded-full border-2 border-white/40 px-8 py-4 text-[15px] font-bold text-white transition-colors hover:bg-white/10"
            >
              Already a member? Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Affiliate Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setModalMode(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-[480px] overflow-hidden rounded-3xl bg-white p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalMode(null)}
              className="absolute right-5 top-5 rounded-full p-1.5 text-[#98A2B3] hover:bg-[#F2F4F7] hover:text-[#101828]"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F7F0] text-[#02704D]">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-[20px] font-extrabold text-[#070A56]">
                  {modalMode === 'apply' ? 'Application Received! 🎉' : 'Welcome Back! 👋'}
                </h3>
                <p className="mt-2 text-[14px] text-[#475467]">
                  {modalMode === 'apply'
                    ? 'Our team will review your application within 2-3 business days and send your unique code.'
                    : 'Logging you into your Markaz affiliate dashboard...'}
                </p>
              </div>
            ) : (
              <div>
                <div className="flex border-b border-[#EAECF0] pb-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setModalMode('apply')}
                    className={`flex-1 pb-2 text-center text-[15px] font-bold transition-colors ${
                      modalMode === 'apply'
                        ? 'border-b-2 border-[#02BC87] text-[#070A56]'
                        : 'text-[#98A2B3] hover:text-[#475467]'
                    }`}
                  >
                    Apply Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode('login')}
                    className={`flex-1 pb-2 text-center text-[15px] font-bold transition-colors ${
                      modalMode === 'login'
                        ? 'border-b-2 border-[#02BC87] text-[#070A56]'
                        : 'text-[#98A2B3] hover:text-[#475467]'
                    }`}
                  >
                    Sign In
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {modalMode === 'apply' && (
                    <div>
                      <label className="block text-[13px] font-semibold text-[#344054] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sara Ahmed"
                        className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[13px] font-semibold text-[#344054] mb-1">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#344054] mb-1">
                      Pakistani Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0300 1234567"
                      className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                    />
                  </div>

                  {modalMode === 'apply' ? (
                    <>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#344054] mb-1">
                          Primary Platform &amp; Social Handle
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Instagram / TikTok / YouTube / WhatsApp group"
                          className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#344054] mb-1">
                          Audience / Follower Count
                        </label>
                        <select className="w-full rounded-xl border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-[#02BC87]">
                          <option>Under 1,000 (WhatsApp / Friends &amp; Family)</option>
                          <option>1,000 – 10,000 (Nano Influencer)</option>
                          <option>10,000 – 50,000 (Micro Influencer)</option>
                          <option>50,000+ (Established Creator)</option>
                        </select>
                      </div>
                    </>
                  ) : (
                    <div>
                      <label className="block text-[13px] font-semibold text-[#344054] mb-1">
                        Password or 6-digit PIN
                      </label>
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="mt-6 w-full rounded-full bg-[#02BC87] py-3.5 text-[15px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors shadow-md"
                  >
                    {modalMode === 'apply' ? 'Submit Application' : 'Log In to Dashboard'}
                  </button>

                  <p className="text-center text-[12px] text-[#98A2B3] mt-3">
                    By proceeding, you agree to Markaz Affiliate Terms &amp; Privacy Policy.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
