"use client";

import { useState } from "react";
import Image from "next/image";
import { isAxiosError } from "axios";
import { FiPlus, FiMinus } from "react-icons/fi";
import toast from "react-hot-toast";

import type { CartItem as CartItemType } from "@/types/cart";
import { useCartStore } from "@/lib/store/cartStore";
import { useAuthStore } from "@/lib/store/authStore";

import styles from "./CartItems.module.css";

interface CartItemProps {
  item: CartItemType;
}

const FALLBACK_IMAGE =
  "https://res.cloudinary.com/vnsmcrgm/image/upload/placeholder.webp";

function CartItem({ item }: CartItemProps) {
  const { product, quantity } = item;

  const [imageSrc, setImageSrc] = useState(
    product?.photo || FALLBACK_IMAGE
  );

  const isLoading = useCartStore((state) => state.isLoading);
  const isUpdating = useCartStore((state) => state.isUpdating);
  const isCheckingOut = useCartStore((state) => state.isCheckingOut);
  const isInitialized = useCartStore((state) => state.isInitialized);

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  const clearCart = useCartStore((state) => state.clearCart);
  const clearUser = useAuthStore((state) => state.clearUser);

  const isDisabled =
    isLoading ||
    isUpdating ||
    isCheckingOut ||
    !isInitialized;

  if (!product) {
    return (
      <li className={styles.item}>
        <p className={styles.unavailable}>
          This product is no longer available.
        </p>
      </li>
    );
  }

  const stockValue = Number(product.stock);

  const stock =
    Number.isSafeInteger(stockValue) && stockValue > 0
      ? stockValue
      : 0;

  const price = Number(product.price);
  const totalPrice = price * quantity;

  const handleImageError = () => {
    if (imageSrc !== FALLBACK_IMAGE) {
      setImageSrc(FALLBACK_IMAGE);
    }
  };

  const handleError = (error: unknown) => {
    if (
      isAxiosError(error) &&
      error.response?.status === 401
    ) {
      clearUser();
      clearCart();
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
        : "Failed to update cart"
    );
  };

  const handleQuantityChange = async (
    newQuantity: number
  ) => {
    const cart = useCartStore.getState();

    if (
      !cart.isInitialized ||
      cart.isLoading ||
      cart.isUpdating ||
      cart.isCheckingOut ||
      !Number.isSafeInteger(newQuantity) ||
      newQuantity < 1 ||
      newQuantity === quantity ||
      (newQuantity > quantity && newQuantity > stock)
    ) {
      return;
    }

    const currentUser = useAuthStore.getState().user;

    try {
      await updateQuantity(product._id, newQuantity);
    } catch (error) {
      if (useAuthStore.getState().user !== currentUser) {
        return;
      }

      handleError(error);
    }
  };

  const handleRemove = async () => {
    const cart = useCartStore.getState();

    if (
      !cart.isInitialized ||
      cart.isLoading ||
      cart.isUpdating ||
      cart.isCheckingOut
    ) {
      return;
    }

    const currentUser = useAuthStore.getState().user;

    try {
      await removeFromCart(product._id);
    } catch (error) {
      if (useAuthStore.getState().user !== currentUser) {
        return;
      }

      handleError(error);
    }
  };

  return (
    <li className={styles.item}>
      <div className={styles.imageWrapper}>
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          sizes="(min-width: 768px) 122px, 120px"
          className={styles.image}
          onError={handleImageError}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.info}>
          <h2 className={styles.name}>
            {product.name}
          </h2>

          <p className={styles.supplier}>
            {product.suppliers}
          </p>
        </div>

        <div className={styles.priceWrapper}>
          <p className={styles.price}>
            ৳ {totalPrice.toFixed(2)}
          </p>

          {quantity > 1 && (
            <p className={styles.unitPrice}>
              ৳ {price.toFixed(2)} / item
            </p>
          )}
        </div>

        <div className={styles.actions}>
          <div className={styles.quantity}>
            <button
              type="button"
              className={styles.quantityButton}
              aria-label={`Increase quantity of ${product.name}`}
              onClick={() =>
                handleQuantityChange(quantity + 1)
              }
              disabled={isDisabled || quantity >= stock}
            >
              <FiPlus aria-hidden="true" />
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
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={() =>
                handleQuantityChange(quantity - 1)
              }
              disabled={isDisabled || quantity <= 1}
            >
              <FiMinus aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className={styles.removeButton}
            onClick={handleRemove}
            disabled={isDisabled}
            aria-label={`Remove ${product.name} from cart`}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

export default function CartItems() {
  const items = useCartStore((state) => state.items);

  return (
    <ul className={styles.list}>
      {items.map((item, index) => (
        <CartItem
          key={item.product?._id ?? `unavailable-${index}`}
          item={item}
        />
      ))}
    </ul>
  );
}