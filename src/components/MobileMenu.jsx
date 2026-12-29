import { ChevronRight, Heart, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function MobileMenu() {
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    navigateTo,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    setIsWishlistOpen,
    cartCount,
    wishlist,
  } = useStore();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigateTo('catalog', { category: 'All', onlyOffers: false });
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isMobileMenuOpen ? 'is-open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`mobile-drawer ${isMobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="mobile-drawer__head">
          <span className="brand-logo">
            <span className="brand-logo__mark">
              N<span className="brand-logo__dot" />
            </span>
            <span>NOVA MART</span>
          </span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close navigation menu"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <form className="nav-search" style={{ width: '100%' }} onSubmit={handleSearchSubmit}>
          <Search size={16} className="nav-search__icon" />
          <input
            type="text"
            className="nav-search__input"
            placeholder="Search NOVA MART..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="nav-search__clear"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
            >
              <X size={13} />
            </button>
          )}
        </form>

        <nav className="mobile-drawer__nav">
          <button
            type="button"
            className="mobile-drawer__link"
            onClick={() => navigateTo('home')}
          >
            <span>Home</span>
            <ChevronRight size={16} />
          </button>
          <button
            type="button"
            className="mobile-drawer__link"
            onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
          >
            <span>Shop All Products</span>
            <ChevronRight size={16} />
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="mobile-drawer__link"
              onClick={() => navigateTo('catalog', { category: cat.id, onlyOffers: false })}
            >
              <span>{cat.name}</span>
              <ChevronRight size={16} />
            </button>
          ))}
          <button
            type="button"
            className="mobile-drawer__link"
            style={{ color: 'var(--color-accent)', fontWeight: 600 }}
            onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: true })}
          >
            <span>Special Offers</span>
            <ChevronRight size={16} />
          </button>
        </nav>

        <div className="mobile-drawer__footer">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsWishlistOpen(true);
            }}
          >
            <Heart size={15} />
            Wishlist ({wishlist.length})
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsCartOpen(true);
            }}
          >
            <ShoppingBag size={15} />
            Bag ({cartCount})
          </button>
        </div>
      </aside>
    </>
  );
}
