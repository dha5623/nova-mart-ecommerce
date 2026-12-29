export const STORAGE_KEYS = {
  CART: 'nova_mart_cart_v1',
  WISHLIST: 'nova_mart_wishlist_v1',
  PROMO: 'nova_mart_promo_v1',
};

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing errors gracefully
  }
}
