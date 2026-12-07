import type { Metadata } from "next";
import Link from "next/link";
import styles from "./FeaturePage.module.css";

export const metadata: Metadata = {
  title: "Secure delivery | E-Pharmacy",
  description: "Learn more about medicine delivery with E-Pharmacy.",
};

export default function FeaturePage() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.title}>Secure delivery</h1>

          <p className={styles.description}>
            Order the medicines you need online and choose a convenient
            delivery address.
          </p>

          <h2 className={styles.subtitle}>How it works</h2>

          <ol className={styles.steps}>
            <li>Choose the medicines you need.</li>
            <li>Add your products to the shopping cart.</li>
            <li>Enter your shipping information.</li>
            <li>Choose your preferred payment method.</li>
            <li>Place your order.</li>
          </ol>

          <Link href="/medicine" className={styles.link}>
            Buy medicine
          </Link>
        </div>
      </div>
    </section>
  );
}