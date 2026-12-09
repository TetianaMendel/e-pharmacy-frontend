"use client";

import { useEffect, useState } from "react";
import { getNearestStores } from "@/lib/api/clientApi";
import { Store } from "@/types/store";
import StoreCard from "@/components/StoreCard/StoreCard";
import Loader from "@/components/Loader/Loader";
import styles from "./MedicineStores.module.css";

export default function MedicineStores() {
    const [stores, setStores] = useState<Store[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        const fetchStores = async () => {
            try {
                const data = await getNearestStores();

                if (!ignore) {
                    setStores(data);
                }
            } catch {
                if (!ignore) {
                    setError(
                        "Something went wrong. Please try again later."
                    );
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        };

        fetchStores();

        return () => {
            ignore = true;
        };
    }, []);

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        Your Nearest Medicine Store
                    </h2>

                    <p className={styles.description}>
                        Search for Medicine, Filter by your location
                    </p>
                </div>

                {isLoading ? (
                    <Loader />
                ) : error ? (
                    <p className={styles.message}>{error}</p>
                ) : stores.length === 0 ? (
                    <p className={styles.message}>
                        No medicine stores found.
                    </p>
                ) : (
                    <ul className={styles.list}>
                        {stores.map((store) => (
                            <StoreCard
                                key={store._id}
                                store={store}
                                variant="home"
                            />
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}