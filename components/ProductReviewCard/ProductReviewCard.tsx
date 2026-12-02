"use client";

import { useState } from "react";
import Image from "next/image";
import { FiUser } from "react-icons/fi";
import type { ProductReview } from "@/types/productReview";
import StarRating from "@/components/StarRating/StarRating";
import styles from "./ProductReviewCard.module.css";

interface ProductReviewCardProps {
  review: ProductReview;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function ProductReviewCard({
  review,
}: ProductReviewCardProps) {
  const [imageError, setImageError] = useState(false);

  const reviewDate = new Date(review.createdAt);

  const formattedDate = Number.isNaN(reviewDate.getTime())
    ? ""
    : dateFormatter.format(reviewDate);

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.author}>
          <div className={styles.avatar}>
            {review.photo && !imageError ? (
              <Image
                src={review.photo}
                alt=""
                width={44}
                height={44}
                className={styles.photo}
                onError={() => setImageError(true)}
              />
            ) : (
              <FiUser
                className={styles.placeholder}
                aria-hidden="true"
              />
            )}
          </div>

          <div className={styles.authorInfo}>
            <h3 className={styles.name}>
              {review.name}
            </h3>

            {formattedDate && (
              <time
                className={styles.date}
                dateTime={review.createdAt}
              >
                {formattedDate}
              </time>
            )}
          </div>
        </div>

        <StarRating rating={review.rating} />
      </div>

      <p className={styles.testimonial}>
        {review.testimonial}
      </p>
    </article>
  );
}