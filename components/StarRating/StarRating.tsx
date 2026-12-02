import { FaStar } from "react-icons/fa";
import styles from "./StarRating.module.css";

interface StarRatingProps {
  rating: number;
}

const STARS_COUNT = 5;

export default function StarRating({
  rating,
}: StarRatingProps) {
  const normalizedRating = Number.isFinite(rating)
    ? Math.min(STARS_COUNT, Math.max(0, rating))
    : 0;

  return (
    <div
      className={styles.rating}
      role="img"
      aria-label={`Rating: ${normalizedRating.toFixed(1)} out of 5`}
    >
      <div
        className={styles.stars}
        aria-hidden="true"
      >
        {Array.from(
          { length: STARS_COUNT },
          (_, index) => {
            const fill = Math.min(
              1,
              Math.max(0, normalizedRating - index)
            );

            return (
              <span
                key={index}
                className={styles.star}
              >
                <FaStar
                  className={styles.emptyStar}
                />

                <span
                  className={styles.starFill}
                  style={{
                    width: `${fill * 100}%`,
                  }}
                >
                  <FaStar
                    className={styles.filledStar}
                  />
                </span>
              </span>
            );
          }
        )}
      </div>

      <span
        className={styles.value}
        aria-hidden="true"
      >
        {normalizedRating.toFixed(1)}
      </span>
    </div>
  );
}