import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrencyExact } from '../utils/formatters';

export default function CheckoutView() {
  const {
    cartItems,
    cartSubtotal,
    promoDiscount,
    appliedPromo,
    standardShipping,
    lastOrder,
    placeOrder,
    navigateTo,
    showToast,
  } = useStore();

  const [shippingMethod, setShippingMethod] = useState('standard');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  const shippingCost = shippingMethod === 'express' ? 22 : standardShipping;
  const taxable = Math.max(0, cartSubtotal - promoDiscount);
  const tax = Number((taxable * 0.08).toFixed(2));
  const total = Number((taxable + shippingCost + tax).toFixed(2));

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const formatCardNumber = (raw) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (raw) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid email is required';
    if (!form.address.trim()) next.address = 'Street address is required';
    if (!form.city.trim()) next.city = 'City is required';
    if (!form.postalCode.trim()) next.postalCode = 'Postal code is required';
    if (form.cardNumber.replace(/\s/g, '').length < 12) next.cardNumber = 'Enter valid card number';
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) next.expiry = 'Use MM/YY';
    if (form.cvc.trim().length < 3) next.cvc = 'Enter 3–4 digits';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Check form fields', 'Please complete all required shipping and payment fields.', 'error');
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      placeOrder(form, shippingMethod);
      setSubmitting(false);
    }, 650);
  };

  if (lastOrder) {
    return (
      <section className="section animate-in">
        <div className="container" style={{ maxWidth: '720px' }}>
          <div className="checkout-card" style={{ textAlign: 'center', padding: '48px 32px' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-success-soft)',
                color: 'var(--color-success)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
              }}
            >
              <CheckCircle2 size={34} />
            </div>

            <span className="section-eyebrow">Order Confirmed</span>
            <h1 className="section-title" style={{ marginBottom: '10px' }}>
              Thank you, {lastOrder.customer.fullName.split(' ')[0]}!
            </h1>
            <p style={{ color: 'var(--color-ink-secondary)', marginBottom: '28px' }}>
              Order <strong>{lastOrder.orderId}</strong> is confirmed on {lastOrder.date}. A receipt
              has been prepared for <strong>{lastOrder.customer.email}</strong>.
            </p>

            <div
              style={{
                textAlign: 'left',
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-surface)',
                marginBottom: '28px',
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: '12px' }}>Order Summary</div>
              {lastOrder.items.map((item) => (
                <div key={item.key} className="summary-row">
                  <span>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span>{formatCurrencyExact(item.lineTotal)}</span>
                </div>
              ))}
              {lastOrder.discount > 0 && (
                <div className="summary-row" style={{ color: 'var(--color-success)' }}>
                  <span>Promo ({lastOrder.promoCode})</span>
                  <span>-{formatCurrencyExact(lastOrder.discount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping ({lastOrder.shippingMethod})</span>
                <span>{lastOrder.shipping === 0 ? 'Free' : formatCurrencyExact(lastOrder.shipping)}</span>
              </div>
              <div className="summary-row">
                <span>Estimated Tax</span>
                <span>{formatCurrencyExact(lastOrder.tax)}</span>
              </div>
              <div className="summary-row summary-row--total">
                <span>Total Paid</span>
                <span>{formatCurrencyExact(lastOrder.total)}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => navigateTo('home')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="section animate-in">
        <div className="container" style={{ maxWidth: '620px' }}>
          <div className="checkout-card empty-state" style={{ padding: '56px 28px' }}>
            <div className="empty-state__icon">
              <ShoppingBag size={26} />
            </div>
            <h1 className="section-title" style={{ fontSize: '26px' }}>
              Your bag is empty
            </h1>
            <p style={{ color: 'var(--color-ink-secondary)' }}>
              Add products to your shopping bag before proceeding to checkout.
            </p>
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
            >
              Browse Catalog
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section animate-in" style={{ paddingTop: '36px' }}>
      <div className="container">
        <div style={{ marginBottom: '22px' }}>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
          >
            <ArrowLeft size={15} />
            Continue Shopping
          </button>
        </div>

        <div className="section-header" style={{ marginBottom: '28px' }}>
          <div>
            <span className="section-eyebrow">
              <Lock size={13} />
              Secure Checkout
            </span>
            <h1 className="section-title">Complete Your Order</h1>
          </div>
        </div>

        <form className="checkout-grid" onSubmit={handleSubmit} noValidate>
          <div style={{ display: 'grid', gap: '24px' }}>
            <div className="checkout-card">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', marginBottom: '18px' }}>
                1. Contact &amp; Shipping Address
              </h2>

              <div className="form-grid">
                <div className="form-field form-field--full">
                  <label className="form-label" htmlFor="chk-name">Full Name *</label>
                  <input
                    id="chk-name"
                    type="text"
                    className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                    placeholder="Alex Morgan"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="chk-email">Email Address *</label>
                  <input
                    id="chk-email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="alex@studio.com"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="chk-phone">Phone (optional)</label>
                  <input
                    id="chk-phone"
                    type="tel"
                    className="form-input"
                    placeholder="+1 (555) 234-5678"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label className="form-label" htmlFor="chk-address">Street Address *</label>
                  <input
                    id="chk-address"
                    type="text"
                    className={`form-input ${errors.address ? 'has-error' : ''}`}
                    placeholder="420 Howard St, Suite 300"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                  />
                  {errors.address && <span className="form-error">{errors.address}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="chk-city">City *</label>
                  <input
                    id="chk-city"
                    type="text"
                    className={`form-input ${errors.city ? 'has-error' : ''}`}
                    placeholder="San Francisco"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                  />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="chk-zip">Postal Code *</label>
                  <input
                    id="chk-zip"
                    type="text"
                    className={`form-input ${errors.postalCode ? 'has-error' : ''}`}
                    placeholder="94105"
                    value={form.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                  />
                  {errors.postalCode && <span className="form-error">{errors.postalCode}</span>}
                </div>
              </div>
            </div>

            <div className="checkout-card">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', marginBottom: '18px' }}>
                2. Delivery Method
              </h2>
              <div style={{ display: 'grid', gap: '12px' }}>
                <label
                  className={`delivery-option ${shippingMethod === 'standard' ? 'is-selected' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14.5px' }}>Standard Studio Courier</div>
                      <div style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)' }}>
                        3–5 business days · Free on orders $150+
                      </div>
                    </div>
                  </div>
                  <strong>{standardShipping === 0 ? 'Free' : formatCurrencyExact(standardShipping)}</strong>
                </label>

                <label
                  className={`delivery-option ${shippingMethod === 'express' ? 'is-selected' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14.5px' }}>Priority Air Express</div>
                      <div style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)' }}>
                        1–2 business days · Insured signature delivery
                      </div>
                    </div>
                  </div>
                  <strong>$22.00</strong>
                </label>
              </div>
            </div>

            <div className="checkout-card">
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '19px',
                  marginBottom: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <CreditCard size={19} />
                3. Payment Details
              </h2>

              <div className="form-grid">
                <div className="form-field form-field--full">
                  <label className="form-label" htmlFor="chk-card">Card Number *</label>
                  <input
                    id="chk-card"
                    type="text"
                    inputMode="numeric"
                    className={`form-input ${errors.cardNumber ? 'has-error' : ''}`}
                    placeholder="4242 4242 4242 4242"
                    value={form.cardNumber}
                    onChange={(e) => updateField('cardNumber', formatCardNumber(e.target.value))}
                  />
                  {errors.cardNumber && <span className="form-error">{errors.cardNumber}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="chk-exp">Expiration (MM/YY) *</label>
                  <input
                    id="chk-exp"
                    type="text"
                    inputMode="numeric"
                    className={`form-input ${errors.expiry ? 'has-error' : ''}`}
                    placeholder="08/29"
                    value={form.expiry}
                    onChange={(e) => updateField('expiry', formatExpiry(e.target.value))}
                  />
                  {errors.expiry && <span className="form-error">{errors.expiry}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="chk-cvc">Security Code (CVC) *</label>
                  <input
                    id="chk-cvc"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    className={`form-input ${errors.cvc ? 'has-error' : ''}`}
                    placeholder="842"
                    value={form.cvc}
                    onChange={(e) => updateField('cvc', e.target.value.replace(/\D/g, ''))}
                  />
                  {errors.cvc && <span className="form-error">{errors.cvc}</span>}
                </div>
              </div>
            </div>
          </div>

          <aside className="checkout-card checkout-card--summary">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', marginBottom: '18px' }}>
              Order Summary ({cartItems.length})
            </h2>

            <div style={{ display: 'grid', gap: '12px', marginBottom: '20px' }}>
              {cartItems.map((item) => (
                <div
                  key={item.key}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '10px',
                      objectFit: 'cover',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--color-border)',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '13.5px', fontWeight: 600 }}>{item.product.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-ink-muted)' }}>
                      {item.color} · Qty {item.quantity}
                    </div>
                  </div>
                  <strong style={{ fontSize: '14px' }}>{formatCurrencyExact(item.lineTotal)}</strong>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '16px' }}>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatCurrencyExact(cartSubtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="summary-row" style={{ color: 'var(--color-success)' }}>
                  <span>Promo ({appliedPromo})</span>
                  <span>-{formatCurrencyExact(promoDiscount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : formatCurrencyExact(shippingCost)}</span>
              </div>
              <div className="summary-row">
                <span>Estimated Tax (8%)</span>
                <span>{formatCurrencyExact(tax)}</span>
              </div>
              <div className="summary-row summary-row--total" style={{ marginBottom: '20px' }}>
                <span>Total</span>
                <span>{formatCurrencyExact(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--lg btn--full"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner" />
                  Processing Order...
                </>
              ) : (
                <>
                  <ShieldCheck size={18} />
                  Place Order · {formatCurrencyExact(total)}
                </>
              )}
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '14px',
                fontSize: '12px',
                color: 'var(--color-ink-muted)',
              }}
            >
              <Truck size={14} />
              <span>Demo storefront checkout · No real card charge</span>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
