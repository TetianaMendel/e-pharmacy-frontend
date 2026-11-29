"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { getNearestStores } from "@/lib/api/clientApi";
import { Store } from "@/types/store";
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
                    <p className={styles.message}>Loading...</p>
                ) : error ? (
                    <p className={styles.message}>{error}</p>
                ) : stores.length === 0 ? (
                    <p className={styles.message}>
                        No medicine stores found.
                    </p>
                ) : (
                    <ul className={styles.list}>
                        {stores.map((store) => (
                            <li key={store._id} className={styles.card}>
                                <div
                                    className={styles.decoration}
                                    aria-hidden="true"
                                >
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className={styles.cardHeader}>
                                    <h3 className={styles.cardTitle}>
                                        <Link
                                            href={`/shop/${store._id}`}
                                            className={styles.cardLink}
                                        >
                                            {store.name}
                                        </Link>
                                    </h3>

                                    <div className={styles.cardInfo}>
                                        <div className={styles.rating}>
                                            <FaStar
                                                className={styles.star}
                                                aria-hidden="true"
                                            />

                                            <span>{store.rating}</span>
                                        </div>

                                        {store.status && (
                                            <span
                                                className={`${styles.status} ${
                                                    store.status === "OPEN"
                                                        ? styles.open
                                                        : styles.close
                                                }`}
                                            >
                                                {store.status}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className={styles.contacts}>
                                    <div className={styles.address}>
                                        <FiMapPin
                                            className={styles.contactIcon}
                                            aria-hidden="true"
                                        />

                                        <div className={styles.addressText}>
                                            <p>{store.address}</p>
                                            <p>{store.city}</p>
                                        </div>
                                    </div>

                                    <a
                                        className={styles.phone}
                                        href={`tel:${store.phone}`}
                                    >
                                        <FiPhone
                                            className={styles.contactIcon}
                                            aria-hidden="true"
                                        />

                                        <span>{store.phone}</span>
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}