import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404 - Page not found | E-Pharmacy",
  description:
    "The E-Pharmacy page you are looking for does not exist or may have been moved.",
};

export default function NotFound() {
  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.code}>404</p>

          <h1 className={styles.title}>
            Oops! Page not found
          </h1>

          <p className={styles.description}>
            Sorry, the page you are looking for does not
            exist or may have been moved.
          </p>

          <Link href="/" className={styles.link}>
            Go back home
          </Link>
        </div>
      </div>
    </section>
  );
}