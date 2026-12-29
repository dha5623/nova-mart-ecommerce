import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { navigateTo, setIsCartOpen, setIsWishlistOpen, showToast } = useStore();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <button
              type="button"
              className="brand-logo"
              style={{ color: '#ffffff' }}
              onClick={() => navigateTo('home')}
            >
              <span className="brand-logo__mark" style={{ backgroundColor: '#ffffff', color: '#0a0a0c' }}>
                N<span className="brand-logo__dot" />
              </span>
              <span>NOVA MART</span>
            </button>
            <p className="footer__tagline">
              Curated minimalist electronics, technical apparel, footwear, and architectural objects designed for modern living.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Departments</h3>
            <ul className="footer__list">
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
                >
                  All Products
                </button>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={() => navigateTo('catalog', { category: cat.id, onlyOffers: false })}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Shopping</h3>
            <ul className="footer__list">
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() => navigateTo('catalog', { category: 'All', onlyOffers: true })}
                >
                  Special Offers
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => setIsCartOpen(true)}>
                  Shopping Bag
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => setIsWishlistOpen(true)}>
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => navigateTo('checkout')}>
                  Checkout
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Customer Care</h3>
            <ul className="footer__list">
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() =>
                    showToast('Shipping Policy', 'Free express shipping on all orders over $150.', 'info')
                  }
                >
                  Shipping &amp; Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() =>
                    showToast('30-Day Returns', 'All items qualify for free 30-day returns.', 'info')
                  }
                >
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() =>
                    showToast('2-Year Warranty', 'Every NOVA MART product carries a 2-year warranty.', 'info')
                  }
                >
                  Warranty Coverage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() =>
                    showToast('Studio Concierge', 'Reach us at support@novamart.studio (24/7).', 'info')
                  }
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} NOVA MART Studio Inc. All rights reserved.</span>
          <span>Designed with precision · Black, White &amp; Electric Blue</span>
        </div>
      </div>
    </footer>
  );
}
