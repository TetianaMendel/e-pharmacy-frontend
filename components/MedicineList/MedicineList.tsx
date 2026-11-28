"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/lib/api/clientApi";
import { Product } from "@/types/product";

interface MedicineListProps {
  discount?: number;
}

export default function MedicineList({
  discount,
}: MedicineListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      setIsLoading(true);
      setError("");

      try {
        const data = await getProducts({ discount });

        if (!ignore) {
          setProducts(data.products);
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
  }, [discount]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (products.length === 0) {
    return <p>Nothing was found for your request</p>;
  }

  return (
    <ul>
      {products.map((product) => (
        <li key={product._id}>
          {product.name} — {product.discount}%
        </li>
      ))}
    </ul>
  );
}