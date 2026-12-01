"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { FiChevronDown, FiSearch, FiFilter } from "react-icons/fi";
import { getCategories } from "@/lib/api/clientApi";
import styles from "./ProductFilters.module.css";

interface ProductFiltersProps {
  category?: string;
  search?: string;
  discount?: number;
}

export default function ProductFilters({
  category,
  search,
  discount,
}: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(
    category ?? ""
  );
  const [searchValue, setSearchValue] = useState(search ?? "");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchCategories = async () => {
      try {
        const data = await getCategories();

        if (!ignore) {
          setCategories(data);
        }
      } catch {
        if (!ignore) {
          setError("Failed to load categories.");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      ignore = true;
    };
  }, []);

  const handleSubmit = (formData: FormData) => {
    const categoryValue = String(
      formData.get("category") ?? ""
    ).trim();

    const medicineValue = String(
      formData.get("search") ?? ""
    ).trim();

    const params = new URLSearchParams();

    if (categoryValue) {
      params.set("category", categoryValue);
    }

    if (medicineValue) {
      params.set("search", medicineValue);
    }

    if (discount !== undefined) {
      params.set("discount", String(discount));
    }

    const query = params.toString();

    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <form className={styles.form} action={handleSubmit}>
      <div className={styles.selectWrapper}>
        <select
          name="category"
          aria-label="Product category"
          className={styles.select}
          value={selectedCategory}
          onChange={(event) =>
            setSelectedCategory(event.target.value)
          }
          disabled={isLoading || Boolean(error)}
        >
          <option value="">Product category</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <FiChevronDown
          className={styles.selectIcon}
          aria-hidden="true"
        />
      </div>

      <div className={styles.searchWrapper}>
        <input
          type="search"
          name="search"
          aria-label="Search medicine"
          placeholder="Search medicine"
          className={styles.searchInput}
          value={searchValue}
          onChange={(event) =>
            setSearchValue(event.target.value)
          }
        />

        <FiSearch
          className={styles.searchIcon}
          aria-hidden="true"
        />
      </div>

      <button type="submit" className={styles.filterButton}>
        <FiFilter
          className={styles.filterIcon}
          aria-hidden="true"
        />
        Filter
      </button>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}