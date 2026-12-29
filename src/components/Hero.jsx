import { ArrowRight, ShieldCheck, Sparkles, Truck, RotateCcw, Award } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Hero() {
  const { navigateTo, openProductDetail } = useStore();

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__card animate-in">
            <div className="hero__glow" />

            <div className="hero__content">
              <div className="hero__pill">
                <span className="hero__pill-dot" />
                <span>Winter Collection · Precision Essentials</span>
              </div>

              <h1 className="hero__title">
                Modern design for <span className="hero__title-accent">everyday</span> performance.
              </h1>

              <p className="hero__description">
                Discover curated acoustic hardware, architectural outerwear, carbon-knit footwear,
                and tactile home objects engineered to outlast trends.
              </p>

              <div className="hero__cta-row">
                <button
                  type="button"
                  className="btn btn--primary btn--lg"
                  onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
                >
                  Shop Now
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--lg"
                  onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: true })}
                >
                  <Sparkles size={17} />
                  View Special Offers
                </button>
              </div>

              <div className="hero__stats">
                <div>
                  <div className="hero__stat-value">18+</div>
                  <div className="hero__stat-label">Curated Releases</div>
                </div>
                <div>
                  <div className="hero__stat-value">4.9 / 5</div>
                  <div className="hero__stat-label">Verified Customer Score</div>
                </div>
                <div>
                  <div className="hero__stat-value">Free</div>
                  <div className="hero__stat-label">Express Shipping $150+</div>
                </div>
              </div>
            </div>

            <div className="hero__visual">
              <div className="hero__image-frame">
                <img
                  src="/images/hero-banner.jpg"
                  alt="NOVA MART flagship headphones, titanium smartwatch, and studio essentials"
                  className="hero__image"
                />

                <button
                  type="button"
                  className="hero__float-badge"
                  onClick={() => openProductDetail('nova-anc-headphones')}
                  aria-label="Inspect Nova Studio Pro ANC Headphones"
                >
                  <span className="hero__float-icon">
                    <Sparkles size={18} />
                  </span>
                  <div style={{ textAlign: 'left' }}>
                    <div className="hero__float-title">Nova Studio Pro ANC</div>
                    <div className="hero__float-sub">Flagship Release · $299</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-bar" aria-label="Store guarantees">
        <div className="container">
          <div className="trust-bar__grid">
            <div className="trust-item">
              <span className="trust-item__icon">
                <Truck size={19} />
              </span>
              <div>
                <div className="trust-item__title">Complimentary Shipping</div>
                <div className="trust-item__sub">On every order over $150</div>
              </div>
            </div>

            <div className="trust-item">
              <span className="trust-item__icon">
                <ShieldCheck size={19} />
              </span>
              <div>
                <div className="trust-item__title">2-Year Studio Warranty</div>
                <div className="trust-item__sub">Full hardware coverage</div>
              </div>
            </div>

            <div className="trust-item">
              <span className="trust-item__icon">
                <RotateCcw size={19} />
              </span>
              <div>
                <div className="trust-item__title">30-Day Hassle-Free Returns</div>
                <div className="trust-item__sub">Prepaid return label included</div>
              </div>
            </div>

            <div className="trust-item">
              <span className="trust-item__icon">
                <Award size={19} />
              </span>
              <div>
                <div className="trust-item__title">Verified Authentic Craft</div>
                <div className="trust-item__sub">Direct from design studio</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
