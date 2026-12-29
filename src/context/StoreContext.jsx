import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { PROMO_CODES } from '../data/siteData';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/storage';

const StoreContext = createContext(null);

export function makeCartKey(productId, color, variant) {
  return `${productId}__${color || 'Default'}__${variant || 'Standard'}`;
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => loadFromStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() => loadFromStorage(STORAGE_KEYS.WISHLIST, []));
  const [appliedPromo, setAppliedPromo] = useState(() => loadFromStorage(STORAGE_KEYS.PROMO, null));

  const [view, setView] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(500);
  const [sortBy, setSortBy] = useState('featured');
  const [onlyOffers, setOnlyOffers] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROMO, appliedPromo);
  }, [appliedPromo]);

  const showToast = useCallback((title, message = '', type = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToCart = useCallback(
    (product, options = {}) => {
      const color = options.color || product.colors?.[0] || 'Default';
      const variant = options.variant || product.variants?.[0] || 'Standard';
      const qtyToAdd = Math.max(1, options.quantity || 1);
      const key = makeCartKey(product.id, color, variant);

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(product.stock || 20, item.quantity + qtyToAdd) }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            color,
            variant,
            quantity: Math.min(product.stock || 20, qtyToAdd),
          },
        ];
      });

      showToast('Added to bag', `${product.name} (${color})`, 'success');
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast('Removed from bag', 'Item removed from your shopping bag.', 'info');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key, nextQuantity) => {
    if (nextQuantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(20, nextQuantity) } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from wishlist', product ? product.name : '', 'info');
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to wishlist', product ? product.name : '', 'success');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const moveWishlistToCart = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      addToCart(product);
      setWishlist((prev) => prev.filter((id) => id !== productId));
    },
    [addToCart]
  );

  const cartItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter(Boolean);
  }, [cart]);

  const wishlistProducts = useMemo(() => {
    return wishlist
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
  }, [wishlist]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const promoDetails = appliedPromo ? PROMO_CODES[appliedPromo] || null : null;

  const promoDiscount = useMemo(() => {
    if (!promoDetails || cartSubtotal === 0) return 0;
    if (cartSubtotal < promoDetails.minSubtotal) return 0;
    return Number(((cartSubtotal * promoDetails.percent) / 100).toFixed(2));
  }, [promoDetails, cartSubtotal]);

  const standardShipping = useMemo(() => {
    if (cartSubtotal === 0 || cartSubtotal >= 150) return 0;
    return 12;
  }, [cartSubtotal]);

  const applyPromoCode = useCallback(
    (rawCode) => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        showToast('Enter a promo code', 'Try NOVA20 or WELCOME10.', 'info');
        return false;
      }
      const found = PROMO_CODES[code];
      if (!found) {
        showToast('Invalid promo code', `Code "${code}" is not active. Try NOVA20.`, 'error');
        return false;
      }
      if (cartSubtotal < found.minSubtotal) {
        showToast(
          'Minimum not reached',
          `Add $${(found.minSubtotal - cartSubtotal).toFixed(0)} more to unlock ${code}.`,
          'info'
        );
        return false;
      }
      setAppliedPromo(code);
      showToast('Promo code applied', `${found.code} (${found.label}) applied.`, 'success');
      return true;
    },
    [cartSubtotal, showToast]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    showToast('Promo removed', 'Discount code cleared.', 'info');
  }, [showToast]);

  const navigateTo = useCallback((nextView, options = {}) => {
    setView(nextView);
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsMobileMenuOpen(false);

    if (options.category !== undefined) {
      setSelectedCategory(options.category);
    }
    if (options.onlyOffers !== undefined) {
      setOnlyOffers(options.onlyOffers);
    } else if (nextView !== 'catalog') {
      setOnlyOffers(false);
    }
    if (options.searchQuery !== undefined) {
      setSearchQuery(options.searchQuery);
    }
    if (nextView === 'checkout') {
      setLastOrder(null);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openProductDetail = useCallback((productId) => {
    setSelectedProductId(productId);
    setView('product');
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(500);
    setSortBy('featured');
    setOnlyOffers(false);
  }, []);

  const placeOrder = useCallback(
    (customerInfo, shippingMethod = 'standard') => {
      const shippingFee = shippingMethod === 'express' ? 22 : standardShipping;
      const taxable = Math.max(0, cartSubtotal - promoDiscount);
      const tax = Number((taxable * 0.08).toFixed(2));
      const total = Number((taxable + shippingFee + tax).toFixed(2));

      const order = {
        orderId: `NM-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        customer: customerInfo,
        items: cartItems,
        subtotal: cartSubtotal,
        discount: promoDiscount,
        promoCode: promoDiscount > 0 ? appliedPromo : null,
        shipping: shippingFee,
        shippingMethod,
        tax,
        total,
      };

      setLastOrder(order);
      setCart([]);
      setAppliedPromo(null);
      showToast('Order confirmed', `Order ${order.orderId} placed successfully.`, 'success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return order;
    },
    [appliedPromo, cartItems, cartSubtotal, promoDiscount, showToast, standardShipping]
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0],
    [selectedProductId]
  );

  const value = {
    products: PRODUCTS,
    cartItems,
    cartCount,
    cartSubtotal,
    promoDetails,
    appliedPromo,
    promoDiscount,
    standardShipping,
    wishlist,
    wishlistProducts,
    view,
    selectedProduct,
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
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    toasts,
    lastOrder,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    moveWishlistToCart,
    applyPromoCode,
    removePromoCode,
    navigateTo,
    openProductDetail,
    resetFilters,
    placeOrder,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
