import type { Metadata } from "next";
import styles from "./page.module.css";
import CartContent from "@/components/CartContent/CartContent";

export const metadata: Metadata = {
  title: "Cart | E-Pharmacy",
  description: "Review your shopping cart and place your order.",
};

export default function CartPage() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h1 className={styles.title}>Cart</h1>

        <CartContent />
      </div>
    </section>
  );
}