import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '@/services/api';
import { toast } from "sonner";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await api.getCart();
        setCart(response.data);
      } catch (error) {
        console.error('Failed to fetch cart:', error);
        toast.error("Failed to load your cart.");
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []);


  const addItemToCart = async (productId, quantity) => {
    try {
      const response = await api.addToCart(productId, quantity);
      setCart(response.data);
      toast.success("Item added to cart!");
    } catch (error) {
      console.error('Failed to add item:', error);
      toast.error("Failed to add item. Please try again.");
    }
  };

  const removeItemFromCart = async (productId) => {
    try {
      const response = await api.removeFromCart(productId);
      setCart(response.data);
      toast.success("Item removed from cart.");
    } catch (error) {
      console.error('Failed to remove item:', error);
      toast.error("Failed to remove item. Please try again.");
    }
  };


  const updateItemQuantity = async (productId, newQuantity) => {
    try {

      setCart(prevCart => {
        const newItems = prevCart.items.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        ).filter(item => item.quantity > 0);

        const newTotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        return {
          items: newItems,
          total: parseFloat(newTotal.toFixed(2))
        };
      });

      const response = await api.updateCartQuantity(productId, newQuantity);
      setCart(response.data); 

      if (newQuantity > 0) {
        toast.info("Cart quantity updated.");
      } else {
        toast.success("Item removed from cart.");
      }

    } catch (error) {
      console.error('Failed to update quantity:', error);
      toast.error("Failed to update cart. Please refresh.");
    }
  };

  const checkout = async (customerDetails) => {
    try {
      const response = await api.checkout(customerDetails);
      return response.data;
    } 
    catch (error) {
      console.error('Failed to checkout:', error);
      toast.error("Checkout failed. Please try again.");
      return null;
    }
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
    toast.success("Checkout successful! Thank you.");
  };

  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const value = { cart, cartCount, addItemToCart, loading, updateItemQuantity , checkout , clearCart};

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};