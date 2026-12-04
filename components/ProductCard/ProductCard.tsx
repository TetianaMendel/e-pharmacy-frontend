
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { useAuthStore } from "@/lib/store/authStore";
import AuthModal from "../AuthModal/AuthModal";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

const FALLBACK_IMAGE =
  "https://res.cloudinary.com/vnsmcrgm/image/upload/placeholder.webp";

export default function ProductCard({ product }: ProductCardProps) {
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

  const handleImageError = () => {
    if (imageSrc !== FALLBACK_IMAGE) {
      setImageSrc(FALLBACK_IMAGE);
    }
  };

  const handleAddToCart = () => {
    if (!isInitialized) return;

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
      <article className={styles.card}>
        <div className={styles.imageWrapper}>
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(min-width: 1440px) 280px,
                   (min-width: 768px) 224px,
                   (min-width: 375px) 335px,
                   calc(100vw - 40px)"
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
              disabled={!isInitialized}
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