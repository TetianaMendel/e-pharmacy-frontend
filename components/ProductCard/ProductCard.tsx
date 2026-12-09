"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import type { Product } from "@/types/product";
import { useAuthStore } from "@/lib/store/authStore";
import { useCartStore } from "@/lib/store/cartStore";
import AuthModal from "../AuthModal/AuthModal";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  isLcp?: boolean;
}

const FALLBACK_IMAGE =
  "https://res.cloudinary.com/vnsmcrgm/image/upload/placeholder.webp";

export default function ProductCard({
  product,
  isLcp = false,
}: ProductCardProps) {
  const [imageSrc, setImageSrc] = useState(
    product.photo || FALLBACK_IMAGE
  );
  const [isAuthModalOpen, setIsAuthModalOpen] =
    useState(false);

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );
  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );
  const clearUser = useAuthStore(
    (state) => state.clearUser
  );

  const addToCart = useCartStore(
    (state) => state.addToCart
  );
  const fetchCart = useCartStore(
    (state) => state.fetchCart
  );
  const clearCart = useCartStore(
    (state) => state.clearCart
  );
  const isCartLoading = useCartStore(
    (state) => state.isLoading
  );
  const isCartUpdating = useCartStore(
    (state) => state.isUpdating
  );
  const isCartInitialized = useCartStore(
    (state) => state.isInitialized
  );

  const stockValue = Number(product.stock);
  const stock =
    Number.isSafeInteger(stockValue) && stockValue > 0
      ? stockValue
      : 0;

  const handleImageError = () => {
    if (imageSrc !== FALLBACK_IMAGE) {
      setImageSrc(FALLBACK_IMAGE);
    }
  };

  const handleAddToCart = async () => {
    if (!isInitialized || stock === 0) return;

    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    const currentCart = useCartStore.getState();

    if (currentCart.isLoading || currentCart.isUpdating) {
      return;
    }

    const currentUser = useAuthStore.getState().user;

    try {
      if (!isCartInitialized) {
        await fetchCart();
      }

      const auth = useAuthStore.getState();
      const cart = useCartStore.getState();

      if (
        !auth.isAuthenticated ||
        auth.user !== currentUser ||
        !cart.isInitialized ||
        cart.isLoading ||
        cart.isUpdating
      ) {
        return;
      }

      const existingItem = cart.items.find(
        (item) => item.product?._id === product._id
      );

      const currentQuantity = existingItem?.quantity ?? 0;

      if (currentQuantity + 1 > stock) {
        toast.error("Not enough stock");
        return;
      }

      await addToCart(product._id, 1);

      if (useAuthStore.getState().user === currentUser) {
        toast.success("Product added to cart");
      }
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
        setIsAuthModalOpen(true);
        return;
      }

      const message = isAxiosError(error)
        ? error.response?.data?.message
        : error instanceof Error
          ? error.message
          : undefined;

      toast.error(
        typeof message === "string"
          ? message
          : "Failed to add product to cart"
      );
    }
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <>
      <article className={styles.card}>
        <div className={styles.imageWrapper}>
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(min-width: 1440px) 280px, (min-width: 768px) 224px, (min-width: 375px) 335px, calc(100vw - 40px)"
            loading={isLcp ? "eager" : "lazy"}
            className={styles.image}
            onError={handleImageError}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.info}>
            <div className={styles.description}>
              <h2
                className={styles.name}
                title={product.name}
              >
                {product.name}
              </h2>

              <p
                className={styles.supplier}
                title={product.suppliers}
              >
                {product.suppliers}
              </p>
            </div>

            <p className={styles.price}>
              ৳{product.price}
            </p>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cartButton}
              onClick={handleAddToCart}
              disabled={
                !isInitialized ||
                stock === 0 ||
                (isAuthenticated &&
                  (isCartLoading || isCartUpdating))
              }
            >
              Add to cart
            </button>

            <Link
              href={`/product/${product._id}`}
              className={styles.detailsLink}
            >
              Details
            </Link>
          </div>
        </div>
      </article>

      {isAuthModalOpen && (
        <AuthModal
          initialMode="login"
          onClose={closeAuthModal}
        />
      )}
    </>
  );
}