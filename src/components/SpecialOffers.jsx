import { useState } from 'react';
import { ArrowRight, Check, Copy, Sparkles } from 'lucide-react';
import { SPECIAL_OFFER } from '../data/siteData';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';

export default function SpecialOffers() {
  const { products, navigateTo, openProductDetail, showToast, applyPromoCode } = useStore();
  const [copied, setCopied] = useState(false);

  const offerProducts = products.filter((p) => p.specialOffer).slice(0, 3);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(SPECIAL_OFFER.promoCode);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
    setCopied(true);
    applyPromoCode(SPECIAL_OFFER.promoCode);
    showToast('Promo code copied', `Code ${SPECIAL_OFFER.promoCode} copied & ready for checkout.`, 'success');
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="offers-banner">
          <div className="offers-banner__glow" />

          <div className="offers-banner__content">
            <span className="offers-banner__eyebrow">
              <Sparkles size={13} />
              {SPECIAL_OFFER.eyebrow}
            </span>

            <h2 className="offers-banner__title">{SPECIAL_OFFER.title}</h2>
            <p className="offers-banner__desc">{SPECIAL_OFFER.description}</p>

            <div className="offers-banner__actions">
              <button
                type="button"
                className="btn btn--accent btn--lg"
                onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: true })}
              >
                Shop Special Offers
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="promo-pill"
                onClick={handleCopyCode}
                title="Copy and apply promo code"
              >
                <span>Code: <strong>{SPECIAL_OFFER.promoCode}</strong></span>
                {copied ? <Check size={16} color="#34d399" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          <div className="offers-banner__cards">
            {offerProducts.map((product) => (
              <div
                key={product.id}
                className="offer-mini-card"
                onClick={() => openProductDetail(product.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProductDetail(product.id);
                  }
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="offer-mini-card__img"
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="offer-mini-card__name">{product.name}</div>
                  <div className="offer-mini-card__prices">
                    <span className="offer-mini-card__now">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span className="offer-mini-card__was">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
                <ArrowRight size={16} color="rgba(255,255,255,0.65)" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
