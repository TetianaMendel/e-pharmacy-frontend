"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { isAxiosError } from "axios";
import { FiMapPin, FiPhone, FiClock } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { getStoreById } from "@/lib/api/clientApi";
import type { Store, WorkingDay, WorkingHours } from "@/types/store";
import styles from "./ShopDetails.module.css";

interface ShopDetailsProps {
    storeId: string;
}

const days: {
    key: keyof WorkingHours;
    label: string;
}[] = [
    { key: "monday", label: "Monday" },
    { key: "tuesday", label: "Tuesday" },
    { key: "wednesday", label: "Wednesday" },
    { key: "thursday", label: "Thursday" },
    { key: "friday", label: "Friday" },
    { key: "saturday", label: "Saturday" },
    { key: "sunday", label: "Sunday" },
];

const formatWorkingDay = (
    day: WorkingDay | null | undefined,
): string => {
    if (day === undefined) {
        return "Not available";
    }

    if (day === null) {
        return "Closed";
    }

    if (day.open === "00:00" && day.close === "00:00") {
        return "Open 24 hours";
    }

    return `${day.open} – ${day.close}`;
};

export default function ShopDetails({
    storeId,
}: ShopDetailsProps) {
    const [store, setStore] = useState<Store | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isNotFound, setIsNotFound] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        let ignore = false;

        const fetchStore = async () => {
            setIsLoading(true);
            setError(null);
            setIsNotFound(false);
            setStore(null);

            try {
                const data = await getStoreById(storeId);

                if (!ignore) {
                    setStore(data);
                }
            } catch (error) {
                if (ignore) {
                    return;
                }

                if (
                    isAxiosError(error) &&
                    (error.response?.status === 404 ||
                        error.response?.status === 400)
                ) {
                    setIsNotFound(true);
                    return;
                }

                setError(
                    "Failed to load store details. Please try again.",
                );
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        };

        fetchStore();

        return () => {
            ignore = true;
        };
    }, [storeId, retryCount]);

    const handleRetry = () => {
        setRetryCount((previous) => previous + 1);
    };

    if (isLoading) {
        return (
            <div className={styles.state} role="status">
                <p className={styles.message}>
                    Loading store details...
                </p>
            </div>
        );
    }

    if (isNotFound) {
        return (
            <div className={styles.state}>
                <p className={styles.message}>
                    Store not found
                </p>

                <Link
                    href="/medicine-store"
                    className={styles.link}
                >
                    Back to medicine stores
                </Link>
            </div>
        );
    }

    if (error || !store) {
        return (
            <div className={styles.state}>
                <p className={styles.message} role="alert">
                    {error || "Store details are unavailable"}
                </p>

                <button
                    type="button"
                    className={styles.link}
                    onClick={handleRetry}
                >
                    Try again
                </button>
            </div>
        );
    }

    return (
        <article className={styles.card}>
            <div className={styles.info}>
                <div className={styles.header}>
                    <h2 className={styles.name}>
                        {store.name}
                    </h2>

                    {store.status && (
                        <span
                            className={`${styles.status} ${
                                store.status === "OPEN"
                                    ? styles.open
                                    : styles.closed
                            }`}
                        >
                            {store.status}
                        </span>
                    )}
                </div>

                {typeof store.rating === "number" &&
                    Number.isFinite(store.rating) && (
                        <div className={styles.rating}>
                            <FaStar
                                className={styles.starIcon}
                                aria-hidden="true"
                            />

                            <span
                                aria-label={`Rating: ${store.rating} out of 5`}
                            >
                                {store.rating.toFixed(1)}
                            </span>
                        </div>
                    )}

                <address className={styles.contacts}>
                    <div className={styles.contact}>
                        <FiMapPin
                            className={styles.contactIcon}
                            aria-hidden="true"
                        />

                        <p>
                            {store.address}, {store.city}
                        </p>
                    </div>

                    <div className={styles.contact}>
                        <FiPhone
                            className={styles.contactIcon}
                            aria-hidden="true"
                        />

                        <a href={`tel:${store.phone}`}>
                            {store.phone}
                        </a>
                    </div>
                </address>
            </div>

            <div className={styles.schedule}>
                <div className={styles.scheduleHeader}>
                    <FiClock
                        className={styles.contactIcon}
                        aria-hidden="true"
                    />

                    <h3 className={styles.subtitle}>
                        Working hours
                    </h3>
                </div>

                <ul className={styles.days}>
                    {days.map(({ key, label }) => (
                        <li
                            key={key}
                            className={styles.day}
                        >
                            <span className={styles.dayName}>
                                {label}
                            </span>

                            <span className={styles.dayHours}>
                                {formatWorkingDay(
                                    store.workingHours?.[key],
                                )}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            <Link
                href="/medicine-store"
                className={styles.link}
            >
                Back to medicine stores
            </Link>
        </article>
    );
}