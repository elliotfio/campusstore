import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import apiClient from '../api/client.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  const refreshCart = async () => {
    if (!isAuthenticated) {
      setCart({ items: [] });
      return;
    }
    setLoading(true);
    try {
      const response = await apiClient.get('/cart');
      setCart(response.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity = 1) => {
    const response = await apiClient.post('/cart/items', { productId, quantity });
    setCart(response.data);
  };

  const updateQuantity = async (productId, quantity) => {
    const response = await apiClient.put(`/cart/items/${productId}`, { quantity });
    setCart(response.data);
  };

  const removeItem = async (productId) => {
    const response = await apiClient.delete(`/cart/items/${productId}`);
    setCart(response.data);
  };

  const clearCart = async () => {
    const response = await apiClient.delete('/cart');
    setCart(response.data);
  };

  const itemCount = cart.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;
  const total =
    cart.items?.reduce((acc, item) => {
      const price = item.product?.price ?? item.priceSnapshot;
      return acc + price * item.quantity;
    }, 0) || 0;

  const value = useMemo(
    () => ({
      cart,
      loading,
      itemCount,
      total,
      refreshCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart
    }),
    [cart, loading, itemCount, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart doit etre utilise dans CartProvider');
  }
  return context;
};
