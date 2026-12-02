"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import type { ProductReviewsResponse } from "@/lib/api/clientApi";
import ProductDescription from "@/components/ProductDescription/ProductDescription";
import ProductReviews from "@/components/ProductReviews/ProductReviews";
import styles from "./ProductTabs.module.css";

type Tab = "description" | "reviews";

interface ProductTabsProps {
  product: Product;
  reviewsData: ProductReviewsResponse | null;
  isReviewsLoading: boolean;
  reviewsError: string | null;
  onReviewsPageChange: (page: number) => void;
}

export default function ProductTabs({
  product,
  reviewsData,
  isReviewsLoading,
  reviewsError,
  onReviewsPageChange,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] =
    useState<Tab>("description");

  return (
    <div className={styles.tabs}>
      <div className={styles.tabList}>
        <button
          type="button"
          className={`${styles.tabButton} ${
            activeTab === "description"
              ? styles.active
              : ""
          }`}
          aria-pressed={activeTab === "description"}
          onClick={() => setActiveTab("description")}
        >
          Description
        </button>

        <button
          type="button"
          className={`${styles.tabButton} ${
            activeTab === "reviews"
              ? styles.active
              : ""
          }`}
          aria-pressed={activeTab === "reviews"}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </button>
      </div>

      <div className={styles.tabContent}>
        {activeTab === "description" ? (
          <ProductDescription product={product} />
        ) : (
          <ProductReviews
            reviewsData={reviewsData}
            isLoading={isReviewsLoading}
            error={reviewsError}
            onPageChange={onReviewsPageChange}
          />
        )}
      </div>
    </div>
  );
}