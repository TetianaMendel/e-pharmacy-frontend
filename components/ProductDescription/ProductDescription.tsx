import type { Product } from "@/types/product";
import styles from "./ProductDescription.module.css";

interface ProductDescriptionProps {
  product: Product;
}

export default function ProductDescription({
  product,
}: ProductDescriptionProps) {
  const { description, usage, precautions } = product;

  if (!description && !usage && !precautions) {
    return (
      <p className={styles.text}>
        No description available.
      </p>
    );
  }

  return (
    <div className={styles.description}>
      {description && (
        <p className={styles.text}>
          {description}
        </p>
      )}

      {usage && (
        <div className={styles.block}>
          <h2 className={styles.title}>
            Usage
          </h2>

          <p className={styles.text}>
            {usage}
          </p>
        </div>
      )}

      {precautions && (
        <div className={styles.block}>
          <h2 className={styles.title}>
            Precautions
          </h2>

          <p className={styles.text}>
            {precautions}
          </p>
        </div>
      )}
    </div>
  );
}