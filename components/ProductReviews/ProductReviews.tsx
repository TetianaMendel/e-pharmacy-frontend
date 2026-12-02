import type { ProductReviewsResponse } from "@/lib/api/clientApi";
import ProductReviewCard from "@/components/ProductReviewCard/ProductReviewCard";
import Pagination from "@/components/Pagination/Pagination";
import styles from "./ProductReviews.module.css";

interface ProductReviewsProps {
  reviewsData: ProductReviewsResponse | null;
  isLoading: boolean;
  error: string | null;
  onPageChange: (page: number) => void;
}

export default function ProductReviews({
  reviewsData,
  isLoading,
  error,
  onPageChange,
}: ProductReviewsProps) {
  if (isLoading && !reviewsData) {
    return (
      <p className={styles.message} role="status">
        Loading reviews...
      </p>
    );
  }

  if (!reviewsData) {
    return (
      <p
        className={styles.message}
        role={error ? "alert" : undefined}
      >
        {error || "No reviews yet."}
      </p>
    );
  }

  if (reviewsData.reviews.length === 0) {
    return (
      <p className={styles.message}>
        No reviews yet.
      </p>
    );
  }

  return (
    <div
      className={styles.reviews}
      aria-busy={isLoading}
    >
      {isLoading && (
        <p className={styles.message} role="status">
          Loading reviews...
        </p>
      )}

      {error && (
        <p className={styles.message} role="alert">
          {error}
        </p>
      )}

      <ul className={styles.list}>
        {reviewsData.reviews.map((review) => (
          <li key={review._id}>
            <ProductReviewCard review={review} />
          </li>
        ))}
      </ul>

      {reviewsData.totalPages > 1 && (
        <div className={styles.pagination}>
          <Pagination
            currentPage={reviewsData.page}
            totalPages={reviewsData.totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}