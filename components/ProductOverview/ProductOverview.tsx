"use client";

import { useState } from "react";
import Image from "next/image";
import { FiPlus, FiMinus } from "react-icons/fi";
import type { Product } from "@/types/product";
import { useAuthStore } from "@/lib/store/authStore";
import StarRating from "@/components/StarRating/StarRating";
import AuthModal from "@/components/AuthModal/AuthModal";
import styles from "./ProductOverview.module.css";

interface ProductOverviewProps {
  product: Product;
  averageRating: number | null;
}

const FALLBACK_IMAGE =
  "https://res.cloudinary.com/vnsmcrgm/image/upload/placeholder.webp";

export default function ProductOverview({
  product,
  averageRating,
}: ProductOverviewProps) {
  const [imageSrc, setImageSrc] = useState(
    product.photo || FALLBACK_IMAGE
  );

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );

  const stockValue = Number(product.stock);

  const stock =
    Number.isSafeInteger(stockValue) && stockValue > 0
      ? stockValue
      : 0;

  const [quantity, setQuantity] = useState(
    stock > 0 ? 1 : 0
  );

  const handleImageError = () => {
    if (imageSrc !== FALLBACK_IMAGE) {
      setImageSrc(FALLBACK_IMAGE);
    }
  };

  const handleIncrease = () => {
    setQuantity((prev) => Math.min(prev + 1, stock));
  };

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  const handleAddToCart = () => {
    if (!isInitialized || stock === 0 || quantity < 1) {
      return;
    }

    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    // Cart API integration will be implemented in the next stage.
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <>
      <div className={styles.overview}>
        <div className={styles.imageWrapper}>
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 364px,
                   (min-width: 375px) 335px,
                   calc(100vw - 40px)"
            className={styles.image}
            onError={handleImageError}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.info}>
            <div className={styles.description}>
              <h1 className={styles.name}>
                {product.name}
              </h1>

              <p className={styles.supplier}>
                {product.suppliers}
              </p>
            </div>

            {averageRating !== null && (
              <div className={styles.rating}>
                <StarRating rating={averageRating} />
              </div>
            )}

            <p className={styles.price}>
              ৳{product.price}
            </p>
          </div>

          <div className={styles.actions}>
            <div className={styles.quantity}>
              <button
                type="button"
                className={styles.quantityButton}
                aria-label="Increase quantity"
                onClick={handleIncrease}
                disabled={quantity >= stock}
              >
                <FiPlus />
              </button>

              <span
                className={styles.quantityValue}
                aria-live="polite"
              >
                {quantity}
              </span>

              <button
                type="button"
                className={styles.quantityButton}
                aria-label="Decrease quantity"
                onClick={handleDecrease}
                disabled={quantity <= 1}
              >
                <FiMinus />
              </button>
            </div>

            <button
              type="button"
              className={styles.cartButton}
              onClick={handleAddToCart}
              disabled={!isInitialized || stock === 0}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>

      {isAuthModalOpen && (
        <AuthModal
          initialMode="login"
          onClose={closeAuthModal}
        />
      )}
    </>
  );
}