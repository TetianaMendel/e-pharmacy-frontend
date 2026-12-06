import { create } from "zustand";

import type { CartItem } from "@/types/cart";

import {
  getCart,
  updateCart,
  checkout,
  type CheckoutRequest,
  type CheckoutResponse,
} from "@/lib/api/clientApi";

interface CartState {
  items: CartItem[];
  total: number;
  isLoading: boolean;
  isUpdating: boolean;
  isCheckingOut: boolean;
  isInitialized: boolean;

  fetchCart: () => Promise<void>;

  addToCart: (
    productId: string,
    quantity?: number
  ) => Promise<void>;

  updateQuantity: (
    productId: string,
    quantity: number
  ) => Promise<void>;

  removeFromCart: (
    productId: string
  ) => Promise<void>;

  placeOrder: (
    data: CheckoutRequest
  ) => Promise<CheckoutResponse>;

  clearCart: () => void;
}

let sessionVersion = 0;

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  isLoading: false,
  isUpdating: false,
  isCheckingOut: false,
  isInitialized: false,

  fetchCart: async () => {
    const {
      isLoading,
      isUpdating,
      isCheckingOut,
    } = get();

    if (isLoading || isUpdating || isCheckingOut) return;

    const version = sessionVersion;

    set({ isLoading: true });

    try {
      const { items, total } = await getCart();

      if (version !== sessionVersion) return;

      set({
        items,
        total,
        isInitialized: true,
      });
    } finally {
      if (version === sessionVersion) {
        set({ isLoading: false });
      }
    }
  },

  addToCart: async (productId, quantity = 1) => {
    const {
      items,
      isLoading,
      isUpdating,
      isCheckingOut,
      isInitialized,
    } = get();

    if (
      isLoading ||
      isUpdating ||
      isCheckingOut ||
      !isInitialized
    ) {
      return;
    }

    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new Error("Invalid quantity");
    }

    const existingItem = items.find(
      (item) => item.product?._id === productId
    );

    const currentQuantity = existingItem?.quantity ?? 0;

    await get().updateQuantity(
      productId,
      currentQuantity + quantity
    );
  },

  updateQuantity: async (productId, quantity) => {
    const {
      isLoading,
      isUpdating,
      isCheckingOut,
      isInitialized,
    } = get();

    if (
      isLoading ||
      isUpdating ||
      isCheckingOut ||
      !isInitialized
    ) {
      return;
    }

    if (!Number.isSafeInteger(quantity) || quantity < 0) {
      throw new Error("Invalid quantity");
    }

    const version = sessionVersion;

    set({ isUpdating: true });

    try {
      await updateCart({ productId, quantity });

      if (version !== sessionVersion) return;

      const { items, total } = await getCart();

      if (version !== sessionVersion) return;

      set({
        items,
        total,
        isInitialized: true,
      });
    } catch (error) {
      if (version === sessionVersion) {
        set({ isInitialized: false });
      }

      throw error;
    } finally {
      if (version === sessionVersion) {
        set({ isUpdating: false });
      }
    }
  },

  removeFromCart: async (productId) => {
    await get().updateQuantity(productId, 0);
  },

  placeOrder: async (data) => {
    const {
      items,
      isLoading,
      isUpdating,
      isCheckingOut,
      isInitialized,
    } = get();

    if (isLoading || isUpdating || isCheckingOut) {
      throw new Error("Another cart operation is in progress");
    }

    if (!isInitialized) {
      throw new Error("Cart is not initialized");
    }

    if (items.length === 0) {
      throw new Error("Cart is empty");
    }

    if (items.some((item) => item.product === null)) {
      throw new Error("Some products are no longer available");
    }

    const version = sessionVersion;

    set({ isCheckingOut: true });

    try {
      const response = await checkout(data);

      if (version !== sessionVersion) {
        throw new Error("User session has changed");
      }

      // Backend confirmed successful order creation
      // and cart clearing.
      set({
        items: [],
        total: 0,
        isInitialized: true,
      });

      // Synchronize the cart with the backend.
      try {
        const { items, total } = await getCart();

        if (version === sessionVersion) {
          set({
            items,
            total,
            isInitialized: true,
          });
        }
      } catch (error) {
        if (version === sessionVersion) {
          set({ isInitialized: false });

          console.error(
            "Failed to synchronize cart after checkout:",
            error
          );
        }
      }

      if (version !== sessionVersion) {
        throw new Error("User session has changed");
      }

      return response;
    } catch (error) {
      if (version === sessionVersion) {
        set({ isInitialized: false });
      }

      throw error;
    } finally {
      if (version === sessionVersion) {
        set({ isCheckingOut: false });
      }
    }
  },

  clearCart: () => {
    sessionVersion += 1;

    set({
      items: [],
      total: 0,
      isLoading: false,
      isUpdating: false,
      isCheckingOut: false,
      isInitialized: false,
    });
  },
}));