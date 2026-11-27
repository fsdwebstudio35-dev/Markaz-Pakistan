import React from 'react';

interface AboutViewProps {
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

export const AboutView: React.FC<AboutViewProps> = ({
  onOpenPage,
  onOpenCatalog,
}) => {
  return (
    <div dir="ltr" className="about-page bg-white text-[#1e1e1e]">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero__inner">
          <div className="about-hero__text">
            <h1 className="about-hero__heading">Supercharging rails of E-commerce</h1>
            <div className="about-hero__cards">
              <div className="about-hero__card">
                <img
                  src="/static-pages/about-images/66c341b7bf7a75f5ac3d97c2_mission-icon.svg"
                  alt="Mission"
                  width={50}
                  height={50}
                  referrerPolicy="no-referrer"
                  className="about-hero__card-icon"
                />
                <h2 className="about-hero__card-title">Mission</h2>
                <p>To enable every Pakistani to start an online business with zero investment.</p>
              </div>

              <div className="about-hero__card">
                <img
                  src="/static-pages/about-images/66c341b7bf7a75f5ac3d9796_vision-icon.svg"
                  alt="Vision"
                  width={50}
                  height={50}
                  referrerPolicy="no-referrer"
                  className="about-hero__card-icon"
                />
                <h2 className="about-hero__card-title">Vision</h2>
                <p>To build a Pakistan where entrepreneurship is easy and e-commerce is accessible to the masses.</p>
              </div>
            </div>
          </div>

          <img
            src="/static-pages/about-images/66c341b6bf7a75f5ac3d9499_about-hero.png"
            alt="Markaz Team"
            referrerPolicy="no-referrer"
            className="about-hero__image"
            loading="eager"
          />
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <h2 className="about-values__heading">Our Values</h2>

        {/* Value 1: Push boundaries */}
        <div className="about-value__grid">
          <div className="about-value__image-wrap">
            <img
              src="/static-pages/about-images/66c3429f409b3d6424bb7931_jan-kohl-NIKDyh6iya0-unsplash.jpg"
              alt="Push boundaries"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="about-value__image"
            />
            <div className="about-value__image-blur" />
          </div>
          <div className="about-value__content">
            <h3 className="about-value__title">Push boundaries</h3>
            <p className="about-value__text">
              We strive to be the best at everything we do and aim for the stars with humility. We never back down and strive to improve upon even the best possible outcomes.
            </p>
            <div className="about-check__list">
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We are fearless</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We challenge the status quo and ask why</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We don&apos;t hesitate to experiment and encourage people to try, fail fast and learn</div>
              </div>
            </div>
          </div>
        </div>

        {/* Value 2: Have Bias for Action */}
        <div className="about-value__grid about-value__grid--reverse">
          <div className="about-value__content">
            <h3 className="about-value__title">Have Bias for Action</h3>
            <p className="about-value__text">
              Action is the key to removing inertia and changing outcomes. We don&apos;t shy away from making tough decisions, believe in empowering each other, and differentiate between one-way and two-way door decisions.
            </p>
            <div className="about-check__list">
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We think big but start small</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We believe in making the wrong decisions and learning along the way rather than being indecisive</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We end every meeting with concrete actions and leave no space for ambiguity</div>
              </div>
            </div>
          </div>
          <div className="about-value__image-wrap">
            <img
              src="/static-pages/about-images/66c342ac866a5b02b31cd895_scott-graham-5fNmWej4tAA-unsplash.jpg"
              alt="Have Bias for Action"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="about-value__image"
            />
            <div className="about-value__image-blur" />
          </div>
        </div>

        {/* Value 3: Be Curious */}
        <div className="about-value__grid">
          <div className="about-value__image-wrap">
            <img
              src="/static-pages/about-images/66c342b57abab8ccb8462176_joshua-earle-C6duwascOEA-unsplash.jpg"
              alt="Be Curious"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="about-value__image"
            />
            <div className="about-value__image-blur" />
          </div>
          <div className="about-value__content">
            <h3 className="about-value__title">Be Curious</h3>
            <p className="about-value__text">
              Curiosity is essential to problem-solving; we encourage questioning everything from a first-principles perspective to understand the depth of a problem.
            </p>
            <div className="about-check__list">
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>There are no silly questions</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>Always ask questions, even if you ask yourselves</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>Always look at the what, how, and why of things to improve your thought process and build a path of logic towards a conclusion</div>
              </div>
            </div>
          </div>
        </div>

        {/* Value 4: Empathy Above All */}
        <div className="about-value__grid about-value__grid--reverse">
          <div className="about-value__content">
            <h3 className="about-value__title">Empathy Above All</h3>
            <p className="about-value__text">
              We are working in a space where building trust is essential. It&apos;s important to understand the plight of our customers from their perspective to understand their core problems and present the most optimal solution.
            </p>
            <div className="about-check__list">
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We bring the voice of our customers into every discussion</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We listen more and speak less</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We prioritize patience and curiosity before our own opinions</div>
              </div>
            </div>
          </div>
          <div className="about-value__image-wrap">
            <img
              src="/static-pages/about-images/66c342bca0adaff805ec4eba_toa-heftiba-_UIVmIBB3JU-unsplash.jpg"
              alt="Empathy Above All"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="about-value__image"
            />
            <div className="about-value__image-blur" />
          </div>
        </div>

        {/* Value 5: Communicate Candidly */}
        <div className="about-value__grid">
          <div className="about-value__image-wrap">
            <img
              src="/static-pages/about-images/66c342c58d65020aba869e12_designecologist-hvgd0ygXuQQ-unsplash.jpg"
              alt="Communicate Candidly"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="about-value__image"
            />
            <div className="about-value__image-blur" />
          </div>
          <div className="about-value__content">
            <h3 className="about-value__title">Communicate Candidly</h3>
            <p className="about-value__text">
              All of us bring diverse perspectives and experiences to the table. We believe in over-communicating for effective collaboration to highlight our strengths as a collective.
            </p>
            <div className="about-check__list">
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We receive and give feedback with humility</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We are documentation obsessed — we document discussions, experiments, and decisions to exercise transparency</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We over-communicate when others depend on us</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>In moments of doubt, we waste no time and connect immediately for clarity</div>
              </div>
            </div>
          </div>
        </div>

        {/* Value 6: Improve Every Day */}
        <div className="about-value__grid about-value__grid--reverse">
          <div className="about-value__content">
            <h3 className="about-value__title">Improve Every Day</h3>
            <p className="about-value__text">
              We believe that perfection in execution is achievable but at the same time extremely difficult. The most important aspect of achieving thirst for perfection is to value continuous improvement. We become analytical in every aspect of the operations of the company, build knowledge pools and improve every day.
            </p>
            <div className="about-check__list">
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We strive to become the best</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We look at data honestly to comprehend</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We build best practices and frameworks to implement them across the board</div>
              </div>
              <div className="about-check__item">
                <img
                  src="/static-pages/about-images/66c3429f409b3d6424bb7920_check-icon.svg"
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="about-check__icon"
                />
                <div>We know that 1% improvement every day leads to world-changing impact</div>
              </div>
            </div>
          </div>
          <div className="about-value__image-wrap">
            <img
              src="/static-pages/about-images/66c342cd0085a4d35162d4c0_ivana-cajina-e6f8IaRQY7M-unsplash_(1).jpg"
              alt="Improve Every Day"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="about-value__image"
            />
            <div className="about-value__image-blur" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="about-contact">
        <h2 className="about-contact__heading">Contact Markaz</h2>
        <p className="about-contact__intro">
          Questions about an order, reselling, or working with Markaz? Call the helpline, email us, or find quick answers in the help center.
        </p>
        <div className="about-contact__cards">
          <a href="tel:+923022222277" className="about-contact__card">
            <span className="about-contact__label">Helpline</span>
            <span className="about-contact__value" dir="ltr">+92 302 2222277</span>
          </a>
          <a href="mailto:hello@markaz.app" className="about-contact__card">
            <span className="about-contact__label">Email</span>
            <span className="about-contact__value" dir="ltr">hello@markaz.app</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenCatalog({ source: 'all' })}
            className="about-contact__card text-left"
          >
            <span className="about-contact__label">Help center</span>
            <span className="about-contact__value">Browse common questions</span>
          </button>
        </div>
        <p className="about-contact__explore">
          New to Markaz? Start{' '}
          <button
            type="button"
            onClick={() => onOpenPage('reseller-pk')}
            className="about-contact__link"
          >
            reselling in Pakistan
          </button>
          , try the{' '}
          <button
            type="button"
            onClick={() => onOpenPage('dropshipping')}
            className="about-contact__link"
          >
            dropshipping portal
          </button>
          , browse 150,000+ products on the{' '}
          <button
            type="button"
            onClick={() => onOpenPage('shop')}
            className="about-contact__link"
          >
            Markaz store
          </button>
          , or read practical guides on the{' '}
          <button
            type="button"
            onClick={() => onOpenPage('blog-post')}
            className="about-contact__link"
          >
            Markaz blog
          </button>
          .
        </p>
      </section>

      {/* Culture Gallery */}
      <section className="about-culture">
        <h2 className="about-culture__heading">Culture</h2>
        <div className="about-culture__gallery">
          <img
            src="/static-pages/about-images/66c342d8628b9b420f3f628d_WhatsApp_Image_2022-08-06_at_11.39.54_PM.jpeg"
            alt="Culture"
            loading="eager"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
          <img
            src="/static-pages/about-images/66c342d6628b9b420f3f6134_20220509_173711.jpg"
            alt="Culture"
            loading="eager"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
          <img
            src="/static-pages/about-images/66c342d6628b9b420f3f6177_IMG_20220819_203112.jpg"
            alt="Culture"
            loading="eager"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
          <img
            src="/static-pages/about-images/66c342d8628b9b420f3f62cb_1_(8).jpeg"
            alt="Culture"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
          <img
            src="/static-pages/about-images/66c342d7628b9b420f3f6213_IMG_8593.jpg"
            alt="Culture"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
          <img
            src="/static-pages/about-images/66c342d8628b9b420f3f6324_IMG_8579.jpg"
            alt="Culture"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
          <img
            src="/static-pages/about-images/66c342d7628b9b420f3f625e_1659955066734.jpg"
            alt="Culture"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
          <img
            src="/static-pages/about-images/66c342d9628b9b420f3f636f_1_(5).jpeg"
            alt="Culture"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="about-culture__image"
          />
        </div>
      </section>
    </div>
  );
};
