import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { Store } from "@/types/store";
import styles from "./StoreCard.module.css";

interface StoreCardProps {
    store: Store;
    variant: "home" | "catalog";
}

export default function StoreCard({
    store,
    variant,
}: StoreCardProps) {
    const isHome = variant === "home";

    return (
        <li className={`${styles.card} ${styles[variant]}`}>
            <div
                className={styles.decoration}
                aria-hidden="true"
            >
                <span />
                <span />
                <span />
            </div>

            <h3 className={styles.cardTitle}>
                {isHome ? (
                    <Link
                        href={`/shop/${store._id}`}
                        className={styles.cardLink}
                    >
                        {store.name}
                    </Link>
                ) : (
                    store.name
                )}
            </h3>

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

            {!isHome && (
                <Link
                    href={`/shop/${store._id}`}
                    className={styles.visitLink}
                >
                    Visit Store
                </Link>
            )}

            <div className={styles.cardInfo}>
                <div
                    className={styles.rating}
                    aria-label={`Rating: ${store.rating} out of 5`}
                >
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
        </li>
    );
}