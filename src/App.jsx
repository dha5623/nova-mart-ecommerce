import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductGridSection from './components/ProductGridSection';
import SpecialOffers from './components/SpecialOffers';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CatalogView from './components/CatalogView';
import ProductDetailView from './components/ProductDetailView';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutView from './components/CheckoutView';
import ToastContainer from './components/ToastContainer';

function StorefrontShell() {
  const { view, products, navigateTo } = useStore();

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <MobileMenu />

      <main style={{ flex: 1 }}>
        {view === 'home' && (
          <>
            <Hero />
            <CategorySection />
            <ProductGridSection
              eyebrow="Editor's Pick"
              title="Featured Products"
              subtitle="Signature hardware, tailoring, and sculptural living essentials chosen for craft and performance."
              products={featuredProducts}
              surface
              actionLabel="Shop Featured"
              onAction={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
            />
            <SpecialOffers />
            <ProductGridSection
              eyebrow="Most Popular"
              title="Best-Selling Products"
              subtitle="Top-rated essentials loved by our community for daily reliability and minimalist form."
              products={bestSellers}
              surface
              actionLabel="View Best Sellers"
              onAction={() => navigateTo('catalog', { category: 'All', onlyOffers: false })}
            />
            <Testimonials />
            <Newsletter />
          </>
        )}

        {view === 'catalog' && <CatalogView />}
        {view === 'product' && <ProductDetailView />}
        {view === 'checkout' && <CheckoutView />}
      </main>

      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
