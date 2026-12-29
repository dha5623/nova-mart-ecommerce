import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculateDiscountPercent, formatPrice } from '../utils/formatters';
import ProductCard from './ProductCard';

export default function ProductDetailView() {
  const {
    products,
    selectedProduct,
    addToCart,
    toggleWishlist,
    wishlist,
    navigateTo,
    setIsCartOpen,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState(selectedProduct.colors?.[0] || 'Default');
  const [selectedVariant, setSelectedVariant] = useState(selectedProduct.variants?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedColor(selectedProduct.colors?.[0] || 'Default');
    setSelectedVariant(selectedProduct.variants?.[0] || 'Standard');
    setQuantity(1);
  }, [selectedProduct]);

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const discount = calculateDiscountPercent(selectedProduct.price, selectedProduct.originalPrice);

  const relatedProducts = products
    .filter((p) => p.category === selectedProduct.category && p.id !== selectedProduct.id)
    .slice(0, 4);

  const handleAddAndOpenBag = () => {
    addToCart(selectedProduct, {
      color: selectedColor,
      variant: selectedVariant,
      quantity,
    });
    setIsCartOpen(true);
  };

  return (
    <section className="section animate-in" style={{ paddingTop: '32px' }}>
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={() => navigateTo('home')}>
            Home
          </button>
          <ChevronRight size={14} />
          <button
            type="button"
            onClick={() => navigateTo('catalog', { category: selectedProduct.category, onlyOffers: false })}
          >
            {selectedProduct.category}
          </button>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--color-ink)', fontWeight: 600 }}>{selectedProduct.name}</span>
        </nav>

        <div style={{ marginBottom: '20px' }}>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => navigateTo('catalog', { category: selectedProduct.category, onlyOffers: false })}
          >
            <ArrowLeft size={15} />
            Back to {selectedProduct.category}
          </button>
        </div>

        <div className="product-detail-grid">
          <div className="product-detail__gallery">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className={`product-detail__img ${selectedProduct.imageFit === 'contain' ? 'product-detail__img--contain' : ''}`}
            />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                {selectedProduct.category}
              </span>
              {selectedProduct.badge && (
                <span className={`product-badge ${discount > 0 ? 'product-badge--sale' : ''}`}>
                  {discount > 0 ? `Save ${discount}%` : selectedProduct.badge}
                </span>
              )}
            </div>

            <h1 className="product-detail__title">{selectedProduct.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={15}
                    fill={idx < Math.round(selectedProduct.rating) ? 'var(--color-star)' : 'none'}
                    color="var(--color-star)"
                  />
                ))}
                <strong style={{ marginLeft: '4px', fontSize: '14px' }}>
                  {selectedProduct.rating.toFixed(1)}
                </strong>
              </div>
              <span style={{ fontSize: '13.5px', color: 'var(--color-ink-muted)' }}>
                {selectedProduct.reviews} verified reviews · {selectedProduct.stock} in stock
              </span>
            </div>

            <div className="product-detail__price-row">
              <span className="product-detail__price">{formatPrice(selectedProduct.price)}</span>
              {selectedProduct.originalPrice && (
                <span className="product-detail__original">
                  {formatPrice(selectedProduct.originalPrice)}
                </span>
              )}
            </div>

            <p style={{ color: 'var(--color-ink-secondary)', fontSize: '15.5px', marginBottom: '24px' }}>
              {selectedProduct.description}
            </p>

            {selectedProduct.colors?.length > 0 && (
              <div>
                <div className="option-label">
                  Finish / Color: <span style={{ color: 'var(--color-accent)' }}>{selectedColor}</span>
                </div>
                <div className="option-chips">
                  {selectedProduct.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`option-chip ${selectedColor === color ? 'is-selected' : ''}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedProduct.variants?.length > 0 && (
              <div>
                <div className="option-label">
                  Size / Edition: <span style={{ color: 'var(--color-accent)' }}>{selectedVariant}</span>
                </div>
                <div className="option-chips">
                  {selectedProduct.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      className={`option-chip ${selectedVariant === variant ? 'is-selected' : ''}`}
                      onClick={() => setSelectedVariant(variant)}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="detail-actions">
              <div className="qty-stepper" aria-label="Select quantity">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={15} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(selectedProduct.stock || 20, q + 1))}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn--primary btn--lg"
                style={{ flex: 1, minWidth: '190px' }}
                onClick={handleAddAndOpenBag}
              >
                <ShoppingBag size={18} />
                Add to Bag · {formatPrice(selectedProduct.price * quantity)}
              </button>

              <button
                type="button"
                className="icon-btn icon-btn--outlined"
                style={{
                  width: '48px',
                  height: '48px',
                  color: isWishlisted ? 'var(--color-danger)' : 'var(--color-ink)',
                }}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleWishlist(selectedProduct.id)}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="specs-box">
              <div className="option-label" style={{ marginBottom: 0 }}>
                Key Specifications
              </div>
              <ul className="specs-list">
                {selectedProduct.specs.map((spec) => (
                  <li key={spec}>
                    <Check size={15} color="var(--color-accent)" style={{ flexShrink: 0 }} />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '10px',
                marginTop: '18px',
                fontSize: '12.5px',
                color: 'var(--color-ink-secondary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Truck size={15} color="var(--color-accent)" />
                <span>Free Ship $150+</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <ShieldCheck size={15} color="var(--color-accent)" />
                <span>2-Year Warranty</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <RotateCcw size={15} color="var(--color-accent)" />
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '72px' }}>
            <div className="section-header" style={{ marginBottom: '28px' }}>
              <div>
                <span className="section-eyebrow">Pairs Well With</span>
                <h2 className="section-title">More in {selectedProduct.category}</h2>
              </div>
            </div>
            <div className="product-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
