import styles from "./Loader.module.css";

interface LoaderProps {
  variant?: "page" | "section";
  message?: string;
}

export default function Loader({
  variant = "section",
  message = "Loading...",
}: LoaderProps) {
  return (
    <div
      className={`${styles.loader} ${styles[variant]}`}
      role="status"
      aria-live="polite"
    >
      <div className={styles.spinner} aria-hidden="true" />

      <p className={styles.message}>{message}</p>
    </div>
  );
}