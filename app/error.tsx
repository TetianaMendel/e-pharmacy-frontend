"use client";

import { useEffect } from "react";
import Link from "next/link";
import styles from "./Error.module.css";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.title}>
            Oops! Something went wrong
          </h1>

          <p className={styles.description}>
            Failed to load the page. Please try again.
          </p>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.button}
              onClick={() => reset()}
            >
              Try again
            </button>

            <Link href="/" className={styles.link}>
              Go back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}