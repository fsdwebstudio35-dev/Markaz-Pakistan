import React from 'react';
import {
  VALUE_PROPS,
  DROPSHIPPING_FEATURES,
  TRENDING_CATEGORIES_DP,
  TESTIMONIALS_ROW_1,
  TESTIMONIALS_ROW_2,
  DROPSHIPPING_FAQS,
} from '../data/dropshippingData';

interface DropshippingPortalViewProps {
  onOpenCatalog: (opts?: { source?: 'all' | 'pakistan' | 'china'; category?: string }) => void;
  onOpenResellerPk: () => void;
  onOpenExportData: () => void;
  onOpenInfo: (topic: string) => void;
}

const GreenCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M14.6667 7.38668V8.00001C14.6659 9.43763 14.2004 10.8365 13.3396 11.9879C12.4788 13.1393 11.2689 13.9817 9.89028 14.3893C8.51166 14.7969 7.03821 14.7479 5.68969 14.2497C4.34116 13.7515 3.18981 12.8307 2.40735 11.6247C1.62488 10.4187 1.25323 8.99205 1.34783 7.55755C1.44242 6.12305 1.99818 4.75756 2.93223 3.66473C3.86628 2.57189 5.12856 1.81027 6.53083 1.49344C7.9331 1.17662 9.40022 1.32157 10.7134 1.90668M14.6667 2.66668L8.00004 9.34001L6.00004 7.34001"
      stroke="#009951"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RopeArrowSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="68" height="27" viewBox="0 0 68 27" fill="none">
    <path
      d="M1.61528 1.93612C1.07009 2.08512 0.748913 2.64788 0.897914 3.19307C1.04691 3.73826 1.60967 4.05944 2.15486 3.91044L1.61528 1.93612ZM17.6247 1.50279L17.7148 0.483409L17.7133 0.483285L17.6247 1.50279ZM34.1283 13.0606L33.1156 13.208L33.1159 13.2095L34.1283 13.0606ZM31.8818 19.4534L32.4753 20.287L32.4763 20.2863L31.8818 19.4534ZM31.3309 4.00297L30.9805 3.04146L30.9797 3.04177L31.3309 4.00297ZM53.1723 8.86946L53.8981 8.14804L53.8978 8.14766L53.1723 8.86946ZM58.286 26.1738C58.6502 26.606 59.2958 26.6612 59.728 26.297L66.7711 20.3621C67.2033 19.9979 67.2585 19.3523 66.8943 18.9201C66.5301 18.4879 65.8845 18.4328 65.4523 18.797L59.1917 24.0724L53.9163 17.8118C53.5521 17.3796 52.9065 17.3245 52.4743 17.6887C52.0421 18.0529 51.9869 18.6985 52.3511 19.1307L58.286 26.1738ZM3.56534 3.54997C4.11517 3.41913 4.45483 2.86733 4.32398 2.3175C4.19313 1.76767 3.64134 1.42801 3.09151 1.55886L3.56534 3.54997ZM8.08491 0.658488C7.52401 0.727921 7.12559 1.23891 7.19502 1.79982C7.26446 2.36072 7.77545 2.75914 8.33635 2.68971L8.08491 0.658488ZM11.2358 2.42803C11.8001 2.39592 12.2315 1.91245 12.1994 1.34818C12.1672 0.783909 11.6838 0.352507 11.1195 0.38462L11.2358 2.42803ZM16.1934 0.376419C15.629 0.346131 15.147 0.779092 15.1167 1.34347C15.0864 1.90784 15.5194 2.38991 16.0837 2.4202L16.1934 0.376419ZM19.5076 2.74877C20.067 2.82912 20.5857 2.44073 20.666 1.88128C20.7464 1.32184 20.358 0.803184 19.7985 0.72284L19.5076 2.74877ZM26.6104 2.61446C26.0958 2.38076 25.4891 2.60848 25.2554 3.12309C25.0217 3.63769 25.2495 4.24432 25.7641 4.47802L26.6104 2.61446ZM29.0129 6.46436C29.4511 6.82133 30.0957 6.75547 30.4526 6.31728C30.8096 5.87908 30.7437 5.23448 30.3055 4.87752L29.0129 6.46436ZM34.592 10.7378C34.3996 10.2063 33.8129 9.93148 33.2814 10.1239C32.75 10.3162 32.4751 10.903 32.6675 11.4344L34.592 10.7378ZM33.1921 14.3757C33.1837 14.9408 33.6349 15.4058 34.2001 15.4143C34.7652 15.4227 35.2302 14.9714 35.2386 14.4063L33.1921 14.3757ZM33.6448 19.1808C33.9995 18.7408 33.9304 18.0966 33.4903 17.7419C33.0503 17.3871 32.4061 17.4563 32.0514 17.8963L33.6448 19.1808ZM30.131 19.154C29.5838 19.2957 29.2552 19.8541 29.3969 20.4012C29.5385 20.9483 30.097 21.277 30.6441 21.1353L30.131 19.154ZM24.5649 19.6756C25.0003 20.036 25.6454 19.9751 26.0057 19.5397C26.3661 19.1042 26.3052 18.4591 25.8698 18.0988L24.5649 19.6756ZM24.3614 15.8437C24.1826 15.3075 23.6031 15.0178 23.0669 15.1966C22.5307 15.3753 22.241 15.9549 22.4198 16.4911L24.3614 15.8437ZM22.6463 10.3666C22.4453 10.8948 22.7105 11.486 23.2387 11.6871C23.7669 11.8881 24.3581 11.6229 24.5591 11.0947L22.6463 10.3666ZM26.0997 8.57306C26.4717 8.1476 26.4284 7.50109 26.003 7.12905C25.5775 6.757 24.931 6.8003 24.559 7.22576L26.0997 8.57306ZM29.3535 3.7203C28.8426 3.96192 28.6243 4.57198 28.8659 5.08292C29.1075 5.59386 29.7175 5.81219 30.2285 5.57058L29.3535 3.7203ZM33.686 4.36179C34.2356 4.23001 34.5744 3.67763 34.4426 3.12802C34.3108 2.57841 33.7584 2.23971 33.2088 2.37149L33.686 4.36179ZM40.8854 1.94168C40.3241 1.87518 39.8152 2.27626 39.7487 2.83752C39.6822 3.39878 40.0833 3.90768 40.6446 3.97418L40.8854 1.94168ZM44.7518 4.88937C45.2882 5.06745 45.8674 4.77698 46.0455 4.24058C46.2236 3.70418 45.9331 3.12498 45.3967 2.9469L44.7518 4.88937ZM52.1647 6.59507C51.723 6.24242 51.0791 6.31459 50.7264 6.75627C50.3738 7.19794 50.4459 7.84187 50.8876 8.19451L52.1647 6.59507ZM53.5336 10.787C53.8949 11.2216 54.5402 11.2811 54.9748 10.9198C55.4094 10.5585 55.4688 9.91324 55.1076 9.47862L53.5336 10.787ZM58.2329 14.5475C58.0048 14.0304 57.4006 13.7962 56.8835 14.0243C56.3665 14.2525 56.1322 14.8566 56.3604 15.3737L58.2329 14.5475ZM57.4333 18.4424C57.5774 18.9889 58.1373 19.3151 58.6838 19.1709C59.2303 19.0268 59.5565 18.467 59.4123 17.9205L57.4333 18.4424ZM60.1678 23.8129C60.17 23.2477 59.7137 22.7877 59.1485 22.7854C58.5833 22.7832 58.1233 23.2395 58.121 23.8047L60.1678 23.8129ZM2.15486 3.91044C2.62331 3.78241 3.09354 3.66225 3.56534 3.54997L3.09151 1.55886C2.59771 1.67637 2.10556 1.80213 1.61528 1.93612L2.15486 3.91044ZM8.33635 2.68971C9.29967 2.57046 10.2667 2.48319 11.2358 2.42803L11.1195 0.38462C10.1052 0.442343 9.09314 0.533683 8.08491 0.658488L8.33635 2.68971ZM16.0837 2.4202C16.568 2.44619 17.0522 2.48022 17.536 2.5223L17.7133 0.483285C17.207 0.439237 16.7003 0.403621 16.1934 0.376419L16.0837 2.4202ZM17.5345 2.52218C18.1946 2.58053 18.8533 2.65482 19.5076 2.74877L19.7985 0.72284C19.1034 0.623009 18.4074 0.544641 17.7148 0.48341L17.5345 2.52218ZM25.7641 4.47802C26.3483 4.74332 26.9156 5.04005 27.463 5.37174L28.5236 3.62127C27.9028 3.24513 27.2635 2.91109 26.6104 2.61446L25.7641 4.47802ZM27.463 5.37174C28.0018 5.69823 28.5214 6.06397 29.0129 6.46436L30.3055 4.87752C29.74 4.4168 29.1429 3.99648 28.5236 3.62127L27.463 5.37174ZM32.6675 11.4344C32.8758 12.0097 33.0275 12.6023 33.1156 13.208L35.141 12.9132C35.032 12.1641 34.8451 11.4371 34.592 10.7378L32.6675 11.4344ZM33.1159 13.2095C33.172 13.5913 33.198 13.9833 33.1921 14.3757L35.2386 14.4063C35.2461 13.904 35.2129 13.4022 35.1408 12.9117L33.1159 13.2095ZM32.0514 17.8963C31.8293 18.1717 31.575 18.4151 31.2873 18.6204L32.4763 20.2863C32.9237 19.967 33.3123 19.5932 33.6448 19.1808L32.0514 17.8963ZM31.2883 18.6197C30.9373 18.8696 30.5471 19.0462 30.131 19.154L30.6441 21.1353C31.2872 20.9688 31.9086 20.6905 32.4753 20.287L31.2883 18.6197ZM25.8698 18.0988C25.5166 17.8066 25.211 17.4706 24.9676 17.1002L23.2574 18.2247C23.6202 18.7765 24.0657 19.2626 24.5649 19.6756L25.8698 18.0988ZM24.9676 17.1002C24.7107 16.7096 24.5095 16.2878 24.3614 15.8437L22.4198 16.4911C22.6211 17.0948 22.8981 17.6781 23.2574 18.2247L24.9676 17.1002ZM24.5591 11.0947C24.7349 10.633 24.9527 10.1901 25.2078 9.77706L23.4664 8.70157C23.1417 9.22732 22.867 9.78677 22.6463 10.3666L24.5591 11.0947ZM25.2078 9.77706C25.4701 9.35238 25.769 8.95125 26.0997 8.57306L24.559 7.22576C24.1583 7.68393 23.7914 8.17549 23.4664 8.70157L25.2078 9.77706ZM30.2285 5.57058C30.7034 5.34601 31.1899 5.14404 31.6822 4.96416L30.9797 3.04177C30.4321 3.24186 29.8878 3.46764 29.3535 3.7203L30.2285 5.57058ZM31.6813 4.96447C32.3379 4.72519 33.0074 4.52453 33.686 4.36179L33.2088 2.37149C32.4559 2.55202 31.7118 2.77498 30.9805 3.04146L31.6813 4.96447ZM40.6446 3.97418C42.0395 4.13946 43.4188 4.44681 44.7518 4.88937L45.3967 2.9469C43.9324 2.46075 42.4178 2.12324 40.8854 1.94168L40.6446 3.97418ZM50.8876 8.19451C51.4331 8.63 51.954 9.0959 52.4469 9.59125L53.8978 8.14766C53.3489 7.59598 52.7697 7.07817 52.1647 6.59507L50.8876 8.19451ZM52.4465 9.59087C52.8267 9.97339 53.1892 10.3727 53.5336 10.787L55.1076 9.47862C54.725 9.01842 54.3217 8.57423 53.8981 8.14804L52.4465 9.59087ZM56.3604 15.3737C56.7976 16.3647 57.1564 17.3923 57.4333 18.4424L59.4123 17.9205C59.1083 16.7676 58.7141 15.6382 58.2329 14.5475L56.3604 15.3737ZM58.121 23.8047C58.1189 24.3468 58.0949 24.8883 58.0489 25.4273L60.0882 25.6015C60.139 25.0066 60.1653 24.4098 60.1678 23.8129L58.121 23.8047Z"
      fill="#02542D"
    />
  </svg>
);

const StarSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="17" viewBox="0 0 18 17" fill="none" aria-hidden="true">
    <path
      d="M9 0L11.0206 6.21885H17.5595L12.2694 10.0623L14.2901 16.2812L9 12.4377L3.70993 16.2812L5.73056 10.0623L0.440492 6.21885H6.97937L9 0Z"
      fill="#E6A000"
    />
  </svg>
);

export const DropshippingPortalView: React.FC<DropshippingPortalViewProps> = ({
  onOpenCatalog,
  onOpenResellerPk,
  onOpenExportData,
  onOpenInfo,
}) => {
  return (
    <div dir="ltr" className="dp-portal">
      {/* Hero Section */}
      <section className="hero_section">
        <div className="w-layout-grid grid_section_wrapper">
          <div className="content_wrapper">
            <h1 className="heading-1">
              Sell More, Earn More.
              <br />
              Hassle-Free Dropshipping with Markaz
            </h1>
            <img
              src="/static-pages/images/img.avif"
              loading="lazy"
              width={354}
              srcSet="/static-pages/images/img-p-500.avif 500w, /static-pages/images/img-p-800.avif 800w, /static-pages/images/img-p-1080.avif 1080w, /static-pages/images/img.avif 1605w"
              sizes="(max-width: 479px) 100vw, (max-width: 767px) 90vw, 100vw"
              alt="Markaz Dropshipping"
              referrerPolicy="no-referrer"
              className="img_hero"
            />
            <div className="text_body_20">
              Join the e-commerce revolution with Markaz Dropshipping. Our user-friendly platform simplifies operations, and boosts your bottom line.
            </div>
            <button
              type="button"
              onClick={() => onOpenCatalog({ source: 'all' })}
              className="markaz_primay_button"
            >
              Start Selling Now
            </button>
          </div>
          <div className="hero_image_wrapp">
            <img
              src="/static-pages/images/img-1.avif"
              loading="lazy"
              width={880.5}
              srcSet="/static-pages/images/img-p-500-1.avif 500w, /static-pages/images/img-p-800-1.avif 800w, /static-pages/images/img-p-1080-1.avif 1080w, /static-pages/images/img-1.avif 1761w"
              sizes="(max-width: 767px) 100vw, (max-width: 991px) 419px, 52vw"
              alt="Markaz Dropshipping Platform"
              referrerPolicy="no-referrer"
              className="img_hero responsive"
            />
          </div>
        </div>
        <img
          src="/static-pages/images/vector-205.png"
          loading="lazy"
          srcSet="/static-pages/images/vector-205-p-500.png 500w, /static-pages/images/vector-205-p-800.png 800w, /static-pages/images/vector-205.png 930w"
          sizes="(max-width: 1919px) 100vw, 1673px"
          alt=""
          referrerPolicy="no-referrer"
          className="slice_bbg"
        />
      </section>

      {/* 3 Value Proposition Cards */}
      <section className="body_section has_background">
        <div className="section_wrapper">
          {VALUE_PROPS.map((vp) => (
            <div key={vp.title} className="vp_card">
              <div className="w-layout-grid vp_wrapper center">
                <div className="content_wrapper is_vp_main">
                  <h2 className="heading-3">{vp.title}</h2>
                  <div className="asset_wrapper is_responsive">
                    <img
                      src={vp.image}
                      loading="lazy"
                      srcSet={vp.imageSrcSet}
                      sizes="(max-width: 479px) 94vw, (max-width: 767px) 84vw, 100vw"
                      alt={vp.title}
                      referrerPolicy="no-referrer"
                      className="img_vp"
                    />
                  </div>
                  <div className="text_wrapper is_vp_detail">
                    <div className="text_body_20">{vp.description}</div>
                    <div className="list_of_value">
                      {vp.bullets.map((bullet) => (
                        <div key={bullet} className="item_list">
                          <div className="icon">
                            <GreenCheckIcon />
                          </div>
                          <div className="text_body_20">{bullet}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="small_cta_wrapper">
                    <div className="cta_heading">
                      <div className="heading-4 is_cta">Start Your Dropshipping Journey Today.</div>
                      <div className="rope_imag">
                        <RopeArrowSvg />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenCatalog({ source: 'all' })}
                      className="markaz_primay_button"
                    >
                      Start Selling Now
                    </button>
                  </div>
                </div>
                <div className="asset_wrapper">
                  <img
                    src={vp.image}
                    loading="lazy"
                    srcSet={vp.imageSrcSet}
                    sizes="(max-width: 767px) 100vw, 70vw"
                    alt={vp.title}
                    referrerPolicy="no-referrer"
                    className="img_vp"
                  />
                </div>
              </div>
            </div>
          ))}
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
              {DROPSHIPPING_FEATURES.map((feat) => (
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

      {/* Top Trending Categories */}
      <section className="body_section has_background">
        <div className="section_wrapper has_spacing">
          <div className="header_cotainer is_center">
            <h2 className="heading-2 center">🔥 Explore top trending categories on Markaz</h2>
          </div>

          <div className="w-full">
            <div role="list" className="item_list_wrapper">
              {TRENDING_CATEGORIES_DP.map((cat) => (
                <div key={cat.label} role="listitem">
                  <button
                    type="button"
                    onClick={() => onOpenCatalog({ category: cat.slug })}
                    className="trending_categories_card text-left"
                  >
                    <img
                      loading="lazy"
                      src={cat.image}
                      alt={cat.label}
                      referrerPolicy="no-referrer"
                      className="trending_icon"
                    />
                    <div className="heading-4">{cat.label}</div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="small_cta_wrapper center">
            <div className="cta_heading">
              <div className="heading-4 is_cta center">Start Your Dropshipping Journey Today.</div>
              <div className="rope_imag cta_center">
                <RopeArrowSvg />
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenCatalog({ source: 'all' })}
              className="markaz_primay_button"
            >
              Start Selling Now
            </button>
          </div>
        </div>
      </section>

      {/* Dropshipping suppliers in Pakistan */}
      <section className="body_section">
        <div className="section_wrapper has_spacing">
          <div className="header_cotainer">
            <h2 className="heading-2">Dropshipping suppliers in Pakistan</h2>
          </div>
          <div className="content_section_wrapper">
            <div className="text_wrapper is_vp_detail">
              <div className="text_body_20">
                The hardest part of starting a dropshipping business is finding suppliers who actually deliver in Pakistan. Markaz puts both sides of the market on one platform: 150,000+ products from Pakistani sellers at wholesale prices, delivered with cash on delivery through logistics partners TCS, Leopards and PostEx. Browse{' '}
                <button
                  type="button"
                  onClick={() => onOpenCatalog({ source: 'all' })}
                  className="inline_text_link"
                >
                  all categories
                </button>{' '}
                to see the full range, or start with a high-demand hub like{' '}
                <button
                  type="button"
                  onClick={() => onOpenCatalog({ category: 'Kitchenware' })}
                  className="inline_text_link"
                >
                  Home Essentials
                </button>
                .
              </div>
              <div className="text_body_20">
                For products you can&apos;t find locally,{' '}
                <button
                  type="button"
                  onClick={() => onOpenCatalog({ source: 'china' })}
                  className="inline_text_link"
                >
                  Markaz China
                </button>{' '}
                adds factory-direct sourcing from Chinese manufacturers — you order through the same account and Markaz manages the shipping to your customer. If selling to your own circle sounds like a better fit than running a store, the{' '}
                <button
                  type="button"
                  onClick={onOpenResellerPk}
                  className="inline_text_link"
                >
                  Markaz reseller app
                </button>{' '}
                uses the same catalogue with zero investment. For a deeper look at who supplies what, read our guides on{' '}
                <button
                  type="button"
                  onClick={() => onOpenInfo('blog')}
                  className="inline_text_link"
                >
                  Pakistani dropshipping suppliers
                </button>{' '}
                and the{' '}
                <button
                  type="button"
                  onClick={() => onOpenInfo('blog')}
                  className="inline_text_link"
                >
                  best dropshipping suppliers in Pakistan
                </button>
                .
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navy Pattern CTA Banner */}
      <section className="body_section">
        <div className="cta_wrapper is_banner">
          <div className="heading-2 center white">Start Your Drop Shipping Journey Today</div>
          <button
            type="button"
            onClick={() => onOpenCatalog({ source: 'all' })}
            className="markaz_primay_button"
          >
            Start Selling Now
          </button>
        </div>
      </section>

      {/* Shopify or WooCommerce Store Export */}
      <section className="body_section">
        <div className="section_wrapper has_spacing">
          <div className="header_cotainer is_center">
            <h2 className="heading-2 center">Have your own Shopify or WooCommerce store?</h2>
            <div className="text_body_20 center">
              Export Markaz products with your own prices as a ready-to-import file. Your store sells, Markaz delivers to your customer — you keep the profit.
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenExportData}
            className="markaz_primay_button"
          >
            Export to my store
          </button>
        </div>
      </section>

      {/* Testimonials Dual Marquee */}
      <section className="body_section">
        <div className="section_wrapper has_spacing has_padding">
          <div className="header_cotainer">
            <h2 className="heading-2">What Our Happy Customers Say</h2>
          </div>

          <div className="content_section_wrapper has_padding">
            <div className="marquee_wrapper">
              <div className="marquee_track marquee_right">
                {[...TESTIMONIALS_ROW_1, ...TESTIMONIALS_ROW_1].map((item, idx) => (
                  <div key={`r1-${idx}`} className="card_sm is_testimonial">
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
                {[...TESTIMONIALS_ROW_2, ...TESTIMONIALS_ROW_2].map((item, idx) => (
                  <div key={`r2-${idx}`} className="card_sm is_testimonial">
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

      {/* Our Trusted Partners */}
      <section className="body_section has_background">
        <div className="section_wrapper">
          <div className="content_section_wrapper">
            <div className="w-layout-grid partnet_section">
              <div className="content_wrapper">
                <div className="heading-2">Our Trusted Partners</div>
                <div className="text_wrapper is_vp_detail">
                  <div className="text_body_20">
                    Dropship 150,000+ hot selling products with 100+ trusted partners, across 10 countries - all at your fingertips.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCatalog({ source: 'all' })}
                  className="markaz_primay_button"
                >
                  Start Selling Now
                </button>
              </div>
              <div className="logo_partner">
                <div className="w-layout-grid partner_wrap">
                  <div className="card_logo">
                    <img
                      src="/static-pages/images/partner_logo.png"
                      loading="lazy"
                      alt="Partner"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="card_logo">
                    <img
                      src="/static-pages/images/partner_logo-1.png"
                      loading="lazy"
                      alt="Partner"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="card_logo">
                    <img
                      src="/static-pages/images/shhopify.png"
                      loading="lazy"
                      alt="Shopify"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <img
                  src="/static-pages/images/vectorsm.png"
                  loading="lazy"
                  width={270}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="circle_line"
                />
                <div className="logo_gradient_green" />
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
              {DROPSHIPPING_FAQS.map((faq) => (
                <div key={faq.question} className="card_sm has_border">
                  <div className="text_wrapper is_feature">
                    <h3 className="heading-4">{faq.question}</h3>
                    <div className="text_body_16 is_secondary">
                      {faq.answer}{' '}
                      {faq.linkText && (
                        <button
                          type="button"
                          onClick={() => onOpenInfo(faq.linkTopic || 'blog')}
                          className="inline_text_link"
                        >
                          {faq.linkText}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Dark Navy Profit Card CTA */}
      <section className="body_section is_cta">
        <div className="doted_circel mb-8" />
        <div className="cta_wrapper is_main">
          <div className="w-layout-grid cta_grid_wrap">
            <div className="content_wrapper is_large_spacing">
              <div className="heading-2 is_white">Start Your Drop Shipping Journey Today</div>
              <div className="card_profit">
                <div className="w-layout-grid base_profit">
                  <div className="text_body_20 is_white">Retail price</div>
                  <div className="text_body_20 is_white center tabular-nums">$50</div>
                  <div className="text_body_20 is_white">Production cost</div>
                  <div className="text_body_20 is_white center tabular-nums">$15</div>
                </div>
                <div className="w-layout-grid result">
                  <div className="heading-4 is_white no_wrap">Your profit</div>
                  <div className="heading-4 is_white is_center tabular-nums">$35</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenCatalog({ source: 'all' })}
                className="mrkaz_btn_secondary"
              >
                Start Selling Now
              </button>
            </div>
            <div className="image_cta_wrapp">
              <img
                src="/static-pages/images/drawkit-vector-illustration-ecommerce-02.png"
                loading="lazy"
                alt="Markaz Dropshipping Profit Illustration"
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
