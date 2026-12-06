"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import Link from "next/link";
import toast from "react-hot-toast";

import { useAuthStore } from "@/lib/store/authStore";
import { useCartStore } from "@/lib/store/cartStore";

import CartItems from "../CartItem/CartItems";
import CheckoutForm from "../CheckoutForm/CheckoutForm";

import styles from "./CartContent.module.css";

export default function CartContent() {
  const router = useRouter();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isAuthInitialized = useAuthStore(
    (state) => state.isInitialized
  );

  const clearUser = useAuthStore(
    (state) => state.clearUser
  );

  const items = useCartStore((state) => state.items);

  const isLoading = useCartStore(
    (state) => state.isLoading
  );

  const isUpdating = useCartStore(
    (state) => state.isUpdating
  );

  const isCheckingOut = useCartStore(
    (state) => state.isCheckingOut
  );

  const isCartInitialized = useCartStore(
    (state) => state.isInitialized
  );

  const fetchCart = useCartStore(
    (state) => state.fetchCart
  );

  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  useEffect(() => {
    if (isAuthInitialized && !isAuthenticated) {
      router.replace("/login?next=%2Fcart");
    }
  }, [isAuthInitialized, isAuthenticated, router]);

  const handleRetry = async () => {
    const currentUser = useAuthStore.getState().user;

    try {
      await fetchCart();
    } catch (error) {
      if (useAuthStore.getState().user !== currentUser) {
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

      toast.error("Failed to load cart. Please try again.");
    }
  };

  if (!isAuthInitialized || !isAuthenticated) {
    return (
      <p className={styles.message} role="status">
        Loading...
      </p>
    );
  }

  if (isLoading && !isCartInitialized) {
    return (
      <p className={styles.message} role="status">
        Loading cart...
      </p>
    );
  }

  if (!isCartInitialized) {
    return (
      <div className={styles.status}>
        <p className={styles.message}>
          Failed to synchronize your cart.
        </p>

        <button
          type="button"
          className={styles.actionButton}
          onClick={handleRetry}
          disabled={
            isLoading || isUpdating || isCheckingOut
          }
        >
          Try again
        </button>
      </div>
    );
  }

  if (items.length === 0 && !isCheckingOut) {
    return (
      <div className={styles.status}>
        <p className={styles.message}>
          Your cart is empty
        </p>

        <Link
          href="/medicine"
          className={styles.actionButton}
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div
      className={styles.content}
      aria-busy={
        isLoading || isUpdating || isCheckingOut
      }
    >
      <CheckoutForm />
      <CartItems />
    </div>
  );
}