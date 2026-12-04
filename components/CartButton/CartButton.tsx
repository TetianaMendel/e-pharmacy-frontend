import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import styles from "./CartButton.module.css";

interface CartButtonProps {
  count?: number;
}

export default function CartButton({ count }: CartButtonProps) {
  return (
    <Link
      href="/cart"
      className={styles.cartButton}
      aria-label={
        count === undefined
          ? "Shopping cart"
          : `Shopping cart: ${count} items`
      }
    >
      <FiShoppingCart
        className={styles.cartIcon}
        aria-hidden="true"
      />

      {count !== undefined && (
       <span className={styles.badge}>{count}</span>
      )}
    </Link>
  );
}