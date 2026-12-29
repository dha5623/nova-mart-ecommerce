import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Home', action: (nav) => nav('home') },
  { label: 'Shop All', action: (nav) => nav('catalog', { category: 'All', onlyOffers: false }) },
  { label: 'Electronics', action: (nav) => nav('catalog', { category: 'Electronics', onlyOffers: false }) },
  { label: 'Fashion', action: (nav) => nav('catalog', { category: 'Fashion', onlyOffers: false }) },
  { label: 'Footwear', action: (nav) => nav('catalog', { category: 'Footwear', onlyOffers: false }) },
  { label: 'Special Offers', action: (nav) => nav('catalog', { category: 'All', onlyOffers: true }) },
];

export default function Navbar() {
  const {
    view,
    selectedCategory,
    onlyOffers,
    searchQuery,
    setSearchQuery,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsMobileMenuOpen,
    navigateTo,
  } = useStore();

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim() && view !== 'catalog') {
      navigateTo('catalog', { category: 'All', onlyOffers: false });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigateTo('catalog', { category: selectedCategory, onlyOffers: false });
  };

  const isNavActive = (label) => {
    if (label === 'Home') return view === 'home';
    if (label === 'Special Offers') return view === 'catalog' && onlyOffers;
    if (label === 'Shop All') return view === 'catalog' && selectedCategory === 'All' && !onlyOffers;
    return view === 'catalog' && selectedCategory === label && !onlyOffers;
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            aria-label="Open navigation menu"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <button
            type="button"
            className="brand-logo"
            onClick={() => navigateTo('home')}
            aria-label="NOVA MART Home"
          >
            <span className="brand-logo__mark">
              N<span className="brand-logo__dot" />
            </span>
            <span>NOVA MART</span>
          </button>
        </div>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`nav-link ${isNavActive(item.label) ? 'is-active' : ''}`}
              onClick={() => item.action(navigateTo)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="navbar__actions">
          <form className="nav-search nav-search--desktop" onSubmit={handleSearchSubmit} role="search">
            <Search size={16} className="nav-search__icon" />
            <input
              type="text"
              className="nav-search__input"
              placeholder="Search products..."
              aria-label="Search products"
              value={searchQuery}
              onChange={handleSearchChange}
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

          <button
            type="button"
            className="icon-btn icon-btn--outlined"
            aria-label={`Open wishlist (${wishlist.length} items)`}
            onClick={() => setIsWishlistOpen(true)}
          >
            <Heart size={19} />
            {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
          </button>

          <button
            type="button"
            className="icon-btn icon-btn--outlined"
            aria-label={`Open shopping bag (${cartCount} items)`}
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
