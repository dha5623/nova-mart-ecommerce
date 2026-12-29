import { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrencyExact } from '../utils/formatters';

export default function CartDrawer() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    promoDiscount,
    appliedPromo,
    standardShipping,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
    navigateTo,
    openProductDetail,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');

  const freeShippingThreshold = 150;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progressPercent = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const estimatedTotal = Math.max(0, cartSubtotal - promoDiscount) + standardShipping;

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (applyPromoCode(promoInput)) {
      setPromoInput('');
    }
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isCartOpen ? 'is-open' : ''}`}
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`side-drawer ${isCartOpen ? 'is-open' : ''}`}
        aria-label="Shopping bag"
      >
        <div className="side-drawer__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} />
            <h2 className="side-drawer__title">Shopping Bag ({cartCount})</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close shopping bag"
            onClick={() => setIsCartOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="side-drawer__body">
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <ShoppingBag size={26} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px' }}>
                Your bag is empty
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)', maxWidth: '280px' }}>
                Explore our latest minimalist hardware, apparel, and home objects to begin your order.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
              >
                Explore Products
              </button>
            </div>
          ) : (
            <>
              <div className="shipping-meter">
                <div className="shipping-meter__text">
                  {remainingForFreeShipping === 0 ? (
                    <span>
                      You unlocked <strong>free express shipping</strong>!
                    </span>
                  ) : (
                    <span>
                      Add <strong>{formatCurrencyExact(remainingForFreeShipping)}</strong> more for{' '}
                      <strong>free express shipping</strong>
                    </span>
                  )}
                </div>
                <div className="shipping-meter__track">
                  <div className="shipping-meter__fill" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>

              {cartItems.map((item) => (
                <div key={item.key} className="drawer-item">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="drawer-item__img"
                    onClick={() => openProductDetail(item.product.id)}
                  />
                  <div className="drawer-item__info">
                    <div
                      className="drawer-item__name"
                      onClick={() => openProductDetail(item.product.id)}
                    >
                      {item.product.name}
                    </div>
                    <div className="drawer-item__variant">
                      {item.color} · {item.variant}
                    </div>

                    <div className="drawer-item__controls">
                      <div className="qty-mini">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.product.name}`}
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <strong style={{ fontSize: '14.5px' }}>
                          {formatCurrencyExact(item.lineTotal)}
                        </strong>
                        <button
                          type="button"
                          aria-label={`Remove ${item.product.name}`}
                          style={{ color: 'var(--color-ink-muted)' }}
                          onClick={() => removeFromCart(item.key)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="side-drawer__footer">
            {appliedPromo ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-accent-soft)',
                  color: 'var(--color-accent)',
                  fontSize: '13px',
                  fontWeight: 600,
                  marginBottom: '14px',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Tag size={14} />
                  Code {appliedPromo} applied
                </span>
                <button type="button" onClick={removePromoCode} style={{ textDecoration: 'underline' }}>
                  Remove
                </button>
              </div>
            ) : (
              <form
                onSubmit={handlePromoSubmit}
                style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}
              >
                <input
                  type="text"
                  className="form-input"
                  style={{ flex: 1, height: '38px', fontSize: '13.5px' }}
                  placeholder="Promo code (e.g. NOVA20)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button type="submit" className="btn btn--secondary btn--sm">
                  Apply
                </button>
              </form>
            )}

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatCurrencyExact(cartSubtotal)}</span>
            </div>
            {promoDiscount > 0 && (
              <div className="summary-row" style={{ color: 'var(--color-success)' }}>
                <span>Discount ({appliedPromo})</span>
                <span>-{formatCurrencyExact(promoDiscount)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Shipping</span>
              <span>{standardShipping === 0 ? 'Free' : formatCurrencyExact(standardShipping)}</span>
            </div>
            <div className="summary-row summary-row--total" style={{ marginBottom: '16px' }}>
              <span>Estimated Total</span>
              <span>{formatCurrencyExact(estimatedTotal)}</span>
            </div>

            <button
              type="button"
              className="btn btn--primary btn--lg btn--full"
              onClick={() => navigateTo('checkout')}
            >
              Proceed to Checkout
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
