import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';

export default function WishlistDrawer() {
  const {
    wishlistProducts,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    moveWishlistToCart,
    openProductDetail,
    navigateTo,
  } = useStore();

  return (
    <>
      <div
        className={`drawer-backdrop ${isWishlistOpen ? 'is-open' : ''}`}
        onClick={() => setIsWishlistOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`side-drawer ${isWishlistOpen ? 'is-open' : ''}`}
        aria-label="Saved wishlist"
      >
        <div className="side-drawer__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Heart size={20} />
            <h2 className="side-drawer__title">Wishlist ({wishlistProducts.length})</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close wishlist"
            onClick={() => setIsWishlistOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="side-drawer__body">
          {wishlistProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <Heart size={26} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px' }}>
                Your wishlist is empty
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)', maxWidth: '280px' }}>
                Tap the heart icon on any product to save favorites for later comparison or purchase.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
              >
                Discover Products
              </button>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div key={product.id} className="drawer-item">
                <img
                  src={product.image}
                  alt={product.name}
                  className="drawer-item__img"
                  onClick={() => openProductDetail(product.id)}
                />
                <div className="drawer-item__info">
                  <div
                    className="drawer-item__name"
                    onClick={() => openProductDetail(product.id)}
                  >
                    {product.name}
                  </div>
                  <div className="drawer-item__variant">
                    {product.category} · <strong>{formatPrice(product.price)}</strong>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => moveWishlistToCart(product.id)}
                    >
                      <ShoppingBag size={14} />
                      Move to Bag
                    </button>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      aria-label={`Remove ${product.name} from wishlist`}
                      onClick={() => toggleWishlist(product.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
