"use client";

import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import { useCartStore } from "@/lib/store/cartStore";
import styles from "./CartButton.module.css";

export default function CartButton() {
  const count = useCartStore((state) =>
    state.items.reduce(
      (total, item) =>
        total + (item.product ? item.quantity : 0),
      0
    )
  );

  const isInitialized = useCartStore(
    (state) => state.isInitialized
  );

  return (
    <Link
      href="/cart"
      className={styles.cartButton}
      aria-label={
        isInitialized
          ? `Shopping cart: ${count} items`
          : "Shopping cart"
      }
    >
      <FiShoppingCart
        className={styles.cartIcon}
        aria-hidden="true"
      />

      {isInitialized && (
        <span className={styles.badge} aria-hidden="true">
          {count}
        </span>
      )}
    </Link>
  );
}