import { ArrowUpRight, Footprints, Headphones, Home, Shirt, Watch } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';

const CATEGORY_ICONS = {
  Electronics: Headphones,
  Fashion: Shirt,
  Footwear: Footprints,
  Accessories: Watch,
  'Home & Living': Home,
};

export default function CategorySection() {
  const { products, navigateTo } = useStore();

  const getCount = (catId) => products.filter((p) => p.category === catId).length;

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Departments</span>
            <h2 className="section-title">Popular Categories</h2>
            <p className="section-subtitle">
              Explore thoughtfully organized collections spanning personal tech, tailoring, footwear, and living spaces.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
          >
            Browse All Catalog
          </button>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Headphones;
            return (
              <button
                key={category.id}
                type="button"
                className="category-card"
                onClick={() => navigateTo('catalog', { category: category.id, onlyOffers: false })}
              >
                <div className="category-card__top">
                  <span className="category-card__icon">
                    <Icon size={21} />
                  </span>
                  <ArrowUpRight size={18} className="category-card__arrow" />
                </div>
                <div>
                  <h3 className="category-card__name">{category.name}</h3>
                  <p className="category-card__meta">
                    {getCount(category.id)} products · {category.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
