
import ProductDetails from "@/components/ProductDetails/ProductDetails";
import styles from "./ProductPage.module.css";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  return (
    <section className={styles.section}>
      <div className="container">
        <ProductDetails key={id} id={id} />
      </div>
    </section>
  );
}