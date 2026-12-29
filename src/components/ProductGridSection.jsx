import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';

export default function ProductGridSection({
  eyebrow,
  title,
  subtitle,
  products,
  surface = false,
  actionLabel = 'View All',
  onAction,
}) {
  const { navigateTo } = useStore();

  const handleAction = () => {
    if (onAction) {
      onAction();
    } else {
      navigateTo('catalog', { category: 'All', onlyOffers: false });
    }
  };

  return (
    <section className={`section ${surface ? 'section--surface' : ''}`}>
      <div className="container">
        <div className="section-header">
          <div>
            {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>

          <button type="button" className="btn btn--secondary btn--sm" onClick={handleAction}>
            {actionLabel}
            <ArrowRight size={15} />
          </button>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
