import type { Metadata } from "next";
import styles from "./ShopPage.module.css";
import ShopDetails from "@/components/ShopDetails/ShopDetails";

export const metadata: Metadata = {
    title: "Shop | E-Pharmacy",
    description: "View medicine store details and working hours.",
};

interface ShopPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ShopPage({
    params,
}: ShopPageProps) {
    const { id } = await params;

    return (
        <section className={styles.section}>
            <div className="container">
                <h1 className={styles.title}>
                    Medicine store
                </h1>

                <ShopDetails storeId={id} />
            </div>
        </section>
    );
}