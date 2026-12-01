import MedicineList from "@/components/MedicineList/MedicineList";
import ProductFilters from "@/components/ProductFilters/ProductFilters";
import styles from "./page.module.css";

interface MedicinePageProps {
  searchParams: Promise<{
    discount?: string | string[];
    category?: string | string[];
    search?: string | string[];
    page?: string | string[];
  }>;
}

export default async function MedicinePage({
  searchParams,
}: MedicinePageProps) {
  const { discount, category, search, page } = await searchParams;

  const parsedDiscount =
    typeof discount === "string" && discount.trim() !== ""
      ? Number(discount)
      : undefined;

  const discountValue =
    parsedDiscount !== undefined &&
    Number.isInteger(parsedDiscount) &&
    parsedDiscount >= 0 &&
    parsedDiscount <= 100
      ? parsedDiscount
      : undefined;

  const categoryValue =
    typeof category === "string"
      ? category.trim() || undefined
      : undefined;

  const searchValue =
    typeof search === "string"
      ? search.trim() || undefined
      : undefined;

  const parsedPage =
    typeof page === "string" ? Number(page) : 1;

  const pageValue =
    Number.isInteger(parsedPage) && parsedPage >= 1
      ? parsedPage
      : 1;

  return (
    <section className={styles.section}>
      <div className="container">
        <h1 className={styles.title}>Medicine</h1>

        <ProductFilters
          key={JSON.stringify([
            categoryValue,
            searchValue,
            discountValue,
          ])}
          category={categoryValue}
          search={searchValue}
          discount={discountValue}
        />

        <MedicineList
          discount={discountValue}
          category={categoryValue}
          search={searchValue}
          page={pageValue}
        />
      </div>
    </section>
  );
}