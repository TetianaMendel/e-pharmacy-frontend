"use client";

import { useEffect, useState } from "react";
import {
  useRouter,
  usePathname,
  useSearchParams,
} from "next/navigation";
import { getProducts } from "@/lib/api/clientApi";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard/ProductCard";
import Pagination from "@/components/Pagination/Pagination";
import styles from "./MedicineList.module.css";

interface MedicineListProps {
  discount?: number;
  category?: string;
  search?: string;
  page?: number;
}

export default function MedicineList({
  discount,
  category,
  search,
  page = 1,
}: MedicineListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(page);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      setIsLoading(true);
      setError("");

      try {
        const data = await getProducts({
          discount,
          category,
          search,
          page,
        });

        if (!ignore) {
          setProducts(data.products);
          setTotalPages(data.totalPages);
          setCurrentPage(data.page);
        }
      } catch {
        if (!ignore) {
          setError("Something went wrong. Please try again later.");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [discount, category, search, page]);

  const handlePageChange = (nextPage: number) => {
    if (
      nextPage < 1 ||
      nextPage > totalPages ||
      nextPage === currentPage
    ) {
      return;
    }

    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (nextPage === 1) {
      params.delete("page");
    } else {
      params.set("page", String(nextPage));
    }

    const query = params.toString();

    router.push(query ? `${pathname}?${query}` : pathname);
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
      <p className={styles.error} role="alert">
        {error}
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className={styles.message}>
        Nothing was found for your request
      </p>
    );
  }

  return (
    <>
      <ul className={styles.list}>
        {products.map((product, index) => (
          <li key={product._id} className={styles.item}>
            <ProductCard
              product={product}
              isLcp={index === 0}
            />
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      )}
    </>
  );
}