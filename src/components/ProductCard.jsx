import { Heart, Plus, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { calculateDiscountPercent, formatPrice } from '../utils/formatters';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, openProductDetail } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="product-card">
      <div
        className="product-card__media"
        onClick={() => openProductDetail(product.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProductDetail(product.id);
          }
        }}
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className={`product-card__image ${product.imageFit === 'contain' ? 'product-card__image--contain' : ''}`}
          loading="lazy"
        />

        <div className="product-card__badges">
          {discount > 0 ? (
            <span className="product-badge product-badge--sale">-{discount}%</span>
          ) : product.badge ? (
            <span className="product-badge">{product.badge}</span>
          ) : null}
        </div>

        <button
          type="button"
          className={`product-card__wishlist ${isWishlisted ? 'is-active' : ''}`}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
        >
          <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta-row">
          <span className="product-card__category">{product.category}</span>
          <span className="product-card__rating">
            <Star size={13} fill="var(--color-star)" color="var(--color-star)" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="product-card__rating-count">({product.reviews})</span>
          </span>
        </div>

        <h3
          className="product-card__title"
          onClick={() => openProductDetail(product.id)}
        >
          {product.name}
        </h3>

        <p className="product-card__desc">{product.shortDescription}</p>

        <div className="product-card__footer">
          <div className="product-card__pricing">
            <span className="product-card__price">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="product-card__original">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus size={15} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
