import { useMemo } from 'react';
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';

export default function CatalogView() {
  const {
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    maxPrice,
    setMaxPrice,
    sortBy,
    setSortBy,
    onlyOffers,
    setOnlyOffers,
    resetFilters,
  } = useStore();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (onlyOffers && !p.specialOffer && !p.originalPrice) return false;
      if (p.price > maxPrice) return false;
      if (query) {
        const hay = `${p.name} ${p.category} ${p.shortDescription} ${p.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'bestselling':
        sorted.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller) || b.reviews - a.reviews);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [products, searchQuery, selectedCategory, onlyOffers, maxPrice, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    maxPrice < 500 ||
    onlyOffers ||
    sortBy !== 'featured';

  return (
    <section className="section animate-in" style={{ paddingTop: '40px' }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: '28px' }}>
          <div>
            <span className="section-eyebrow">
              <SlidersHorizontal size={13} />
              Catalog
            </span>
            <h1 className="section-title">
              {onlyOffers
                ? 'Special Offers & Studio Markdowns'
                : selectedCategory === 'All'
                  ? 'All Curated Essentials'
                  : selectedCategory}
            </h1>
            <p className="section-subtitle">
              Filter by department, price ceiling, or keyword to find your exact setup.
            </p>
          </div>
        </div>

        <div className="catalog-layout">
          <aside className="filter-panel" aria-label="Product filters">
            <div>
              <div className="filter-group__title">Search</div>
              <div className="nav-search" style={{ width: '100%' }}>
                <Search size={15} className="nav-search__icon" />
                <input
                  type="text"
                  className="nav-search__input"
                  placeholder="Keyword or product..."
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
              </div>
            </div>

            <div>
              <div className="filter-group__title">Category</div>
              <div className="filter-category-list">
                <button
                  type="button"
                  className={`filter-category-btn ${selectedCategory === 'All' ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory('All')}
                >
                  <span>All Departments</span>
                  <span>{products.length}</span>
                </button>
                {CATEGORIES.map((cat) => {
                  const count = products.filter((p) => p.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`filter-category-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      <span>{cat.name}</span>
                      <span>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="filter-group__title">Max Price</div>
              <input
                type="range"
                min={50}
                max={500}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="price-range-slider"
                aria-label="Maximum price filter"
              />
              <div className="price-range-labels">
                <span>$50</span>
                <span style={{ color: 'var(--color-accent)' }}>Up to ${maxPrice}</span>
              </div>
            </div>

            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={onlyOffers}
                  onChange={(e) => setOnlyOffers(e.target.checked)}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--color-accent)' }}
                />
                <span>Special offers only</span>
              </label>
            </div>

            {hasActiveFilters && (
              <button type="button" className="btn btn--secondary btn--sm btn--full" onClick={resetFilters}>
                <RotateCcw size={14} />
                Reset All Filters
              </button>
            )}
          </aside>

          <div>
            <div className="catalog-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                <Filter size={15} />
                <span>
                  Showing <strong>{filteredProducts.length}</strong>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </span>
              </div>

              <div className="catalog-toolbar__controls">
                <label htmlFor="catalog-sort" style={{ fontSize: '13.5px', color: 'var(--color-ink-muted)' }}>
                  Sort by:
                </label>
                <select
                  id="catalog-sort"
                  className="select-control"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="bestselling">Best Selling</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div
                className="empty-state"
                style={{
                  border: '1px dashed var(--color-border-strong)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '64px 24px',
                }}
              >
                <div className="empty-state__icon">
                  <Search size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px' }}>No matching products</h3>
                <p style={{ color: 'var(--color-ink-secondary)', maxWidth: '380px', fontSize: '14.5px' }}>
                  No items matched your current search or price filter. Reset filters to view the full collection.
                </p>
                <button type="button" className="btn btn--primary" onClick={resetFilters}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="catalog-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
