import React from 'react';
import {
  RESELLER_TOP_CARDS,
  RESELLER_DETAIL_CARDS,
  RESELLER_FEATURES,
  RESELLER_TESTIMONIALS_ROW_1,
  RESELLER_TESTIMONIALS_ROW_2,
  RESELLER_FAQS,
} from '../data/resellerPkData';

interface ResellerPkViewProps {
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string }) => void;
  onOpenDropshipping: () => void;
  onOpenInfo: (topic: string) => void;
}

const PLAYSTORE_URL =
  'https://play.google.com/store/apps/details?id=com.markaz.app&pcampaignid=web_share';

const StarSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none" aria-hidden="true">
    <path
      d="M9 0L11.0206 6.21885H17.5595L12.2694 10.0623L14.2901 16.2812L9 12.4377L3.70993 16.2812L5.73056 10.0623L0.440492 6.21885H6.97937L9 0Z"
      fill="#E6A000"
    />
  </svg>
);

export const ResellerPkView: React.FC<ResellerPkViewProps> = ({
  onOpenCatalog,
  onOpenDropshipping,
  onOpenInfo,
}) => {
  return (
    <div dir="ltr" className="dp-portal">
      {/* Hero Section */}
      <section className="hero_section">
        <div className="w-layout-grid grid_section_wrapper">
          <div className="content_wrapper">
            <h1 className="heading-1">Start your business with zero investment</h1>
            <img
              src="/static-pages/images/phone_mockup.png"
              loading="lazy"
              width={354}
              sizes="(max-width: 479px) 100vw, (max-width: 687px) 93vw, (max-width: 767px) 639px, 100vw"
              alt="Markaz Reseller App"
              srcSet="/static-pages/images/phone_mockup-p-500.png 500w, /static-pages/images/phone_mockup.png 639w"
              referrerPolicy="no-referrer"
              className="img_hero"
            />
            <div className="text_body_20">
              Hundreds of thousands of resellers making up to PKR 100,000 monthly.
            </div>
            <a
              href={PLAYSTORE_URL}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="markaz_primay_button"
            >
              Download the App
            </a>
          </div>
          <div className="hero_image_wrapp is_resller">
            <img
              src="/static-pages/images/phone_mockup.png"
              loading="lazy"
              width={480}
              sizes="(max-width: 767px) 100vw, 639px"
              alt="Markaz Reseller App"
              srcSet="/static-pages/images/phone_mockup-p-500.png 500w, /static-pages/images/phone_mockup.png 639w"
              referrerPolicy="no-referrer"
              className="img_hero responsive"
            />
          </div>
        </div>
        <img
          src="/static-pages/images/vector-205.png"
          loading="lazy"
          sizes="100vw"
          srcSet="/static-pages/images/vector-205-p-500.png 500w, /static-pages/images/vector-205-p-800.png 800w, /static-pages/images/vector-205.png 930w"
          alt=""
          referrerPolicy="no-referrer"
          className="slice_bbg"
        />
      </section>

      {/* Unlock Your Potential Intro */}
      <section className="body_section">
        <div className="section_wrapper has_spacing">
          <div className="header_cotainer is_center is_medium_spacing">
            <h2 className="heading-2 center is_max_cahracter">
              Unlock Your Potential with Markaz: Earn Up to PKR 100,000 Monthly!
            </h2>
            <div className="text_body_20 is_center">
              Join the social commerce revolution in Pakistan with Markaz, where you can explore an extensive marketplace of in-demand products. Start your online business and sell from the comfort of your home. Our app is designed with user-friendliness in mind, utilizing advanced technology to ensure you have the best experience possible. Together, we aim to create over 1 million micro-entrepreneurs in Pakistan!
            </div>
            <a
              href={PLAYSTORE_URL}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="markaz_primay_button center"
            >
              Download the App
            </a>
          </div>
        </div>
      </section>

      {/* 3 Top Benefit Cards */}
      <section className="body_section">
        <div className="section_wrapper">
          <div className="w-layout-grid pk_benefit_wrapper">
            {RESELLER_TOP_CARDS.map((card) => (
              <div key={card.title} className="card_large">
                <div className="image_card_large">
                  <img
                    src={card.image}
                    loading="lazy"
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="img_benefit_pk"
                  />
                </div>
                <div className="text_card_wrap">
                  <div className="heading-4">{card.title}</div>
                  <div className="text_body_16">{card.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits of becoming a Markaz reseller */}
      <section className="body_section has_background">
        <div className="section_wrapper has_spacing">
          <div className="w-layout-grid benfit_detail_pk">
            <div className="content_wrapper">
              <div className="heading-2">Benefits of becoming a Markaz reseller</div>
              <img
                src="/static-pages/images/man-20on-20a-20globe-203d-20illustration.avif"
                loading="lazy"
                alt="Global Reselling"
                referrerPolicy="no-referrer"
                className="pk_benefit _80 on_mobile"
              />
              <div className="text_wrapper is_vp_detail">
                <div className="text_body_20">
                  Markaz is revolutionizing eCommerce in Pakistan, empowering our resellers to earn up to PKR 100,000 each month by collaborating with the best suppliers and fostering a strong reseller network.
                </div>
              </div>
              <a
                href={PLAYSTORE_URL}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="markaz_primay_button"
              >
                Download the App
              </a>
            </div>
            <img
              src="/static-pages/images/man-20on-20a-20globe-203d-20illustration.avif"
              loading="lazy"
              alt="Global Reselling"
              referrerPolicy="no-referrer"
              className="pk_benefit _80"
            />
          </div>

          <div className="w-layout-grid card_wrapper">
            {RESELLER_DETAIL_CARDS.map((item) => (
              <div key={item.title} className="card_sm has_border">
                <img
                  src={item.image}
                  loading="lazy"
                  width={60}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="img_feature"
                />
                <div className="text_wrapper is_feature">
                  <div className="heading-4">{item.title}</div>
                  <div className="text_body_16 is_secondary">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Features */}
      <section className="body_section">
        <div className="section_wrapper has_spacing">
          <div className="header_cotainer">
            <h2 className="heading-2">Our Features</h2>
          </div>
          <div className="content_section_wrapper">
            <div className="w-layout-grid feature_wrapper">
              {RESELLER_FEATURES.map((feat) => (
                <div key={feat.title} className="card_sm">
                  <img
                    src={feat.image}
                    loading="lazy"
                    width={60}
                    alt={feat.title}
                    referrerPolicy="no-referrer"
                    className="img_feature"
                  />
                  <div className="text_wrapper is_feature">
                    <div className="heading-4">{feat.title}</div>
                    <div className="text_body_16 is_secondary">{feat.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reselling apps in Pakistan: earning from home */}
      <section className="body_section">
        <div className="section_wrapper has_spacing">
          <div className="header_cotainer">
            <h2 className="heading-2">Reselling apps in Pakistan: earning from home</h2>
          </div>
          <div className="content_section_wrapper">
            <div className="text_wrapper is_vp_detail">
              <div className="text_body_20">
                Reselling apps have made earning from home a normal job in Pakistan — homemakers, students and salaried people sell in their spare time without renting a shop or buying stock. The model is simple: pick products at wholesale price, share them with your circle on WhatsApp or Facebook, add your margin, and the app delivers the parcel and collects the cash. Start by browsing{' '}
                <button
                  type="button"
                  onClick={() => onOpenCatalog({ source: 'all' })}
                  className="inline_text_link"
                >
                  all categories on Markaz
                </button>{' '}
                to see what sells in your circle —{' '}
                <button
                  type="button"
                  onClick={() => onOpenCatalog({ category: 'Kitchenware' })}
                  className="inline_text_link"
                >
                  Home Essentials
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onOpenCatalog({ category: 'Kitchenware' })}
                  className="inline_text_link"
                >
                  Kitchenware
                </button>{' '}
                are popular first picks because customers reorder them.
              </div>
              <div className="text_body_20">
                If you would rather run a proper online store, the{' '}
                <button
                  type="button"
                  onClick={onOpenDropshipping}
                  className="inline_text_link"
                >
                  Markaz dropshipping portal
                </button>{' '}
                connects the same catalogue to Shopify and WooCommerce stores. And before choosing an app, compare your options: our guides{' '}
                <button
                  type="button"
                  onClick={() => onOpenInfo('blog')}
                  className="inline_text_link"
                >
                  reselling apps in Pakistan compared
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onOpenInfo('blog')}
                  className="inline_text_link"
                >
                  Daraz vs Markaz for resellers
                </button>{' '}
                break down products, payouts and cash on delivery in plain numbers.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pattern CTA Banner */}
      <section className="body_section">
        <div className="cta_wrapper is_banner is_pk_banner">
          <div className="cta_wrapper_inner">
            <div className="text_24_medium is_white has_max_ch">
              Start your very own online reselling business with Markaz App.
            </div>
            <a
              href={PLAYSTORE_URL}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="markaz_primay_button middle"
            >
              Download the App
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Dual Marquee */}
      <section className="body_section">
        <div className="section_wrapper has_spacing has_padding">
          <div className="header_cotainer has_padding">
            <h2 className="heading-2 is_testimonial">What Our Happy Customers Say</h2>
          </div>

          <div className="content_section_wrapper has_padding">
            <div className="marquee_wrapper">
              <div className="marquee_track marquee_right">
                {[...RESELLER_TESTIMONIALS_ROW_1, ...RESELLER_TESTIMONIALS_ROW_1].map((item, idx) => (
                  <div key={`res-r1-${idx}`} className="card_sm is_testimonial">
                    <div className="text_body_16 is_max_character">&ldquo;{item.quote}&rdquo;</div>
                    <div className="review">
                      <div className="heading-6">{item.author}</div>
                      <div className="stars_group">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <div key={s} className="star_rate">
                            <StarSvg />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="white_blur" />
              <div className="white_blur on_left" />
            </div>

            <div className="marquee_wrapper mt-2">
              <div className="marquee_track marquee_left">
                {[...RESELLER_TESTIMONIALS_ROW_2, ...RESELLER_TESTIMONIALS_ROW_2].map((item, idx) => (
                  <div key={`res-r2-${idx}`} className="card_sm is_testimonial">
                    <div className="text_body_16 is_max_character">&ldquo;{item.quote}&rdquo;</div>
                    <div className="review">
                      <div className="heading-6">{item.author}</div>
                      <div className="stars_group">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <div key={s} className="star_rate">
                            <StarSvg />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="white_blur" />
              <div className="white_blur on_left" />
            </div>
          </div>
        </div>
      </section>

      {/* Our World Class Backers */}
      <section className="body_section">
        <div className="section_wrapper">
          <div className="content_section_wrapper">
            <div className="cta_wrapper is_backer_banner">
              <div className="w-layout-grid partner_wrap is_on_baner">
                <div className="investor_wrapper">
                  <div className="investor_bx">
                    <img
                      src="/static-pages/images/ycombinator-ar21-201.png"
                      loading="lazy"
                      width={269}
                      alt="Y Combinator"
                      referrerPolicy="no-referrer"
                      className="backer_logo"
                    />
                  </div>
                  <div className="investor_bx">
                    <img
                      src="/static-pages/images/card-1.png"
                      loading="lazy"
                      alt="Investor"
                      referrerPolicy="no-referrer"
                      className="backer_logo"
                    />
                  </div>
                </div>
                <div className="heading-2 is_white is_middle">Our World Class Backers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="doted_circel" />

      {/* Frequently Asked Questions */}
      <section className="body_section">
        <div className="section_wrapper has_spacing">
          <div className="header_cotainer">
            <h2 className="heading-2">Frequently asked questions</h2>
          </div>
          <div className="content_section_wrapper">
            <div className="w-layout-grid feature_wrapper is_faq">
              {RESELLER_FAQS.map((faq) => (
                <div key={faq.question} className="card_sm has_border">
                  <div className="text_wrapper is_feature">
                    <h3 className="heading-4">{faq.question}</h3>
                    <div className="text_body_16 is_secondary">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom White CTA Banner */}
      <section className="body_section">
        <div className="doted_circel mb-8" />
        <div className="cta_wrapper is_white_background">
          <div className="w-layout-grid cta_grid_wrap has_padding is_reseller">
            <div className="content_wrapper is_large_spacing is_center">
              <div className="heading-2">Become a Markaz Reseller Now! Be Bold and Independent</div>
              <div className="cta_text_wrapp">
                <div className="text_body_20">
                  Markaz facilitates every Pakistani to earn online by starting their own business. We provide personally curated quality products at a wholesale price. Our members get the flexibility of working from home and spending more time with their families.
                </div>
              </div>
              <a
                href={PLAYSTORE_URL}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="mrkaz_btn_secondary"
              >
                Download the App
              </a>
            </div>
            <div className="image_cta_wrapp no_background">
              <img
                src="/static-pages/images/marketing-5-46-201.png"
                loading="lazy"
                sizes="(max-width: 479px) 100vw, (max-width: 767px) 54vw, (max-width: 991px) 76vw, 750px"
                srcSet="/static-pages/images/marketing-5-46-201-p-500.png 500w, /static-pages/images/marketing-5-46-201.png 750w"
                alt="Start selling with Markaz"
                referrerPolicy="no-referrer"
                className="img_drawkit"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
