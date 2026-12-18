import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductVariant, DeliveryFrequency } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    frequency?: DeliveryFrequency,
    variant?: ProductVariant,
    customDays?: string[]
  ) => { success: boolean; message?: string };
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => { success: boolean; message?: string };
  updateVariant: (productId: string, oldVariantId: string, newVariant: ProductVariant) => void;
  updateFrequency: (productId: string, variantId: string, frequency: DeliveryFrequency, customDays?: string[]) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  couponCode: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'quantum_dairy_cart_v2';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading cart', e);
    }
    return [];
  });

  const [couponCode, setCouponCode] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [items]);

  const addToCart = (
    product: Product,
    quantity = 1,
    frequency: DeliveryFrequency = 'once',
    variant?: ProductVariant,
    customDays?: string[]
  ) => {
    const activeVariant = variant || product.variants[0];
    if (!activeVariant.inStock || activeVariant.stockCount <= 0) {
      return { success: false, message: `${product.name} (${activeVariant.name}) is currently out of stock.` };
    }

    let errorMsg: string | undefined = undefined;

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedVariant.id === activeVariant.id && item.frequency === frequency
      );

      if (existingIndex > -1) {
        const currentQty = prev[existingIndex].quantity;
        const newQty = currentQty + quantity;

        if (newQty > activeVariant.stockCount) {
          errorMsg = `Cannot add more. Maximum available stock for ${activeVariant.name} is ${activeVariant.stockCount}.`;
          return prev;
        }

        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: newQty, customDays } : item
        );
      }

      if (quantity > activeVariant.stockCount) {
        errorMsg = `Maximum available stock for ${activeVariant.name} is ${activeVariant.stockCount}.`;
        return prev;
      }

      return [
        ...prev,
        {
          product,
          selectedVariant: activeVariant,
          quantity,
          frequency,
          customDays,
        },
      ];
    });

    if (errorMsg) {
      return { success: false, message: errorMsg };
    }
    return { success: true };
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    setItems((prev) =>
      prev.filter((item) => {
        if (variantId) {
          return !(item.product.id === productId && item.selectedVariant.id === variantId);
        }
        return item.product.id !== productId;
      })
    );
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return { success: true };
    }

    let errorMsg: string | undefined = undefined;

    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && item.selectedVariant.id === variantId) {
          if (quantity > item.selectedVariant.stockCount) {
            errorMsg = `Only ${item.selectedVariant.stockCount} units available in stock.`;
            return { ...item, quantity: item.selectedVariant.stockCount };
          }
          return { ...item, quantity };
        }
        return item;
      })
    );

    if (errorMsg) {
      return { success: false, message: errorMsg };
    }
    return { success: true };
  };

  const updateVariant = (productId: string, oldVariantId: string, newVariant: ProductVariant) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && item.selectedVariant.id === oldVariantId) {
          const clampedQty = Math.min(item.quantity, newVariant.stockCount);
          return {
            ...item,
            selectedVariant: newVariant,
            quantity: Math.max(1, clampedQty),
          };
        }
        return item;
      })
    );
  };

  const updateFrequency = (productId: string, variantId: string, frequency: DeliveryFrequency, customDays?: string[]) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedVariant.id === variantId
          ? { ...item, frequency, customDays }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode(null);
  };

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + item.selectedVariant.price * item.quantity,
    0
  );

  // Delivery fee is free above 200 INR or if any subscription item is present
  const hasSubscription = items.some((item) => item.frequency !== 'once');
  const deliveryFee = subtotal === 0 || subtotal >= 200 || hasSubscription ? 0 : 35;

  // Coupon discount
  let discount = 0;
  if (couponCode === 'FARM20') {
    discount = Math.round(subtotal * 0.2); // 20% off
  } else if (couponCode === 'FIRSTMILK') {
    discount = Math.min(50, subtotal);
  }

  const total = Math.max(0, subtotal - discount + deliveryFee);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'FARM20' || clean === 'FIRSTMILK') {
      setCouponCode(clean);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setCouponCode(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateVariant,
        updateFrequency,
        clearCart,
        itemCount,
        subtotal,
        deliveryFee,
        discount,
        total,
        couponCode,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
