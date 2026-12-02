"use client";

import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import {
  getProductById,
  getProductReviews,
} from "@/lib/api/clientApi";
import type { ProductReviewsResponse } from "@/lib/api/clientApi";
import type { Product } from "@/types/product";
import ProductOverview from "@/components/ProductOverview/ProductOverview";
import ProductTabs from "@/components/ProductTabs/ProductTabs";
import styles from "./ProductDetails.module.css";

interface ProductDetailsProps {
  id: string;
}

export default function ProductDetails({
  id,
}: ProductDetailsProps) {
  const [product, setProduct] =
    useState<Product | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [reviewsData, setReviewsData] =
    useState<ProductReviewsResponse | null>(null);

  const [isReviewsLoading, setIsReviewsLoading] =
    useState(true);

  const [reviewsError, setReviewsError] =
    useState<string | null>(null);

  const [reviewsPage, setReviewsPage] = useState(1);

  useEffect(() => {
    let ignore = false;

    const fetchProduct = async () => {
      setIsLoading(true);
      setError(null);
      setProduct(null);

      try {
        const data = await getProductById(id);

        if (!ignore) {
          setProduct(data);
        }
      } catch (error) {
        if (!ignore) {
          if (isAxiosError(error)) {
            setError(
              error.response?.data?.message ||
                "Failed to fetch product"
            );
          } else {
            setError("Something went wrong");
          }
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  useEffect(() => {
    let ignore = false;

    const fetchReviews = async () => {
      setIsReviewsLoading(true);
      setReviewsError(null);

      try {
        const data = await getProductReviews(id, {
          page: reviewsPage,
        });

        if (!ignore) {
          setReviewsData(data);
        }
      } catch (error) {
        if (!ignore) {
          if (isAxiosError(error)) {
            setReviewsError(
              error.response?.data?.message ||
                "Failed to fetch reviews"
            );
          } else {
            setReviewsError("Something went wrong");
          }
        }
      } finally {
        if (!ignore) {
          setIsReviewsLoading(false);
        }
      }
    };

    fetchReviews();

    return () => {
      ignore = true;
    };
  }, [id, reviewsPage]);

  const handleReviewsPageChange = (page: number) => {
    if (
      !reviewsData ||
      isReviewsLoading ||
      !Number.isInteger(page) ||
      page < 1 ||
      page > reviewsData.totalPages ||
      page === reviewsPage
    ) {
      return;
    }

    setIsReviewsLoading(true);
    setReviewsPage(page);
  };

  if (isLoading) {
    return (
      <p className={styles.message} role="status">
        Loading...
      </p>
    );
  }

  if (error) {
    return (
      <p className={styles.message} role="alert">
        {error}
      </p>
    );
  }

  if (!product) {
    return (
      <p className={styles.message}>
        Product not found
      </p>
    );
  }

  return (
    <div className={styles.details}>
      <ProductOverview
        product={product}
        averageRating={reviewsData?.averageRating ?? null}
      />

      <ProductTabs
        product={product}
        reviewsData={reviewsData}
        isReviewsLoading={isReviewsLoading}
        reviewsError={reviewsError}
        onReviewsPageChange={handleReviewsPageChange}
      />
    </div>
  );
}