"use client";

import { useEffect, type ReactNode } from "react";
import { isAxiosError } from "axios";
import { useAuthStore } from "@/lib/store/authStore";
import { useCartStore } from "@/lib/store/cartStore";

interface CartProviderProps {
  children: ReactNode;
}

export default function CartProvider({
  children,
}: CartProviderProps) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );
  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );
  const userEmail = useAuthStore(
    (state) => state.user?.email
  );
  const clearUser = useAuthStore(
    (state) => state.clearUser
  );

  const fetchCart = useCartStore(
    (state) => state.fetchCart
  );
  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  useEffect(() => {
    if (!isInitialized) return;

    clearCart();

    if (!isAuthenticated || !userEmail) return;

    let ignore = false;

    const loadCart = async () => {
      try {
        await fetchCart();
      } catch (error) {
        if (ignore) return;

        const currentAuth = useAuthStore.getState();

        if (
          !currentAuth.isAuthenticated ||
          currentAuth.user?.email !== userEmail
        ) {
          return;
        }

        if (
          isAxiosError(error) &&
          error.response?.status === 401
        ) {
          clearUser();
          clearCart();
          return;
        }

        console.error("Failed to load cart:", error);
      }
    };

    loadCart();

    return () => {
      ignore = true;
      clearCart();
    };
  }, [
    isAuthenticated,
    isInitialized,
    userEmail,
    fetchCart,
    clearCart,
    clearUser,
  ]);

  return <>{children}</>;
}