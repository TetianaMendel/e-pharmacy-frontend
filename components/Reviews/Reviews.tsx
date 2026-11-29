"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { getReviews } from "@/lib/api/clientApi";
import { Review } from "@/types/review";
import styles from "./Reviews.module.css";

export default function Reviews() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const listRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        let ignore = false;

        const fetchReviews = async () => {
            try {
                const data = await getReviews();

                if (!ignore) {
                    setReviews(data);
                }
            } catch {
                if (!ignore) {
                    setError(true);
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        };

        fetchReviews();

        return () => {
            ignore = true;
        };
    }, []);

    useEffect(() => {
        const list = listRef.current;

        if (!list) return;

        const updateScrollState = () => {
            const { scrollLeft, scrollWidth, clientWidth } = list;

            setCanScrollLeft(scrollLeft > 1);
            setCanScrollRight(
                scrollLeft + clientWidth < scrollWidth - 1
            );
        };

        updateScrollState();

        list.addEventListener("scroll", updateScrollState);

        const resizeObserver = new ResizeObserver(updateScrollState);

        resizeObserver.observe(list);

        return () => {
            list.removeEventListener("scroll", updateScrollState);
            resizeObserver.disconnect();
        };
    }, [reviews, isLoading, error]);

    const scrollReviews = (direction: "left" | "right") => {
        const list = listRef.current;

        if (!list) return;

        const card = list.firstElementChild;

        if (!card) return;

        const cardWidth = card.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
        const scrollDistance = cardWidth + gap;

        list.scrollBy({
            left: direction === "left"
                ? -scrollDistance
                : scrollDistance,
            behavior: "smooth",
        });
    };

    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.heading}>
                    <h2 className={styles.title}>Reviews</h2>

                    <p className={styles.subtitle}>
                        Search for Medicine, Filter by your location
                    </p>
                </div>

                {isLoading && (
                    <p className={styles.message} role="status">
                        Loading reviews...
                    </p>
                )}

                {error && (
                    <p className={styles.message} role="alert">
                        Failed to load reviews.
                    </p>
                )}

                {!isLoading && !error && reviews.length === 0 && (
                    <p className={styles.message}>
                        No reviews available.
                    </p>
                )}

                {!isLoading && !error && reviews.length > 0 && (
                    <>
                        <ul
                            ref={listRef}
                            className={styles.list}
                            tabIndex={0}
                            aria-label="Customer reviews"
                        >
                            {reviews.map((review) => (
                                <li
                                    key={review._id}
                                    className={styles.item}
                                >
                                    <article className={styles.card}>
                                        <Image
                                            src={review.photo}
                                            alt=""
                                            width={64}
                                            height={64}
                                            className={styles.avatar}
                                        />

                                        <h3 className={styles.name}>
                                            {review.name}
                                        </h3>

                                        <p className={styles.review}>
                                            {review.testimonial}
                                        </p>
                                    </article>
                                </li>
                            ))}
                        </ul>

                        {(canScrollLeft || canScrollRight) && (
                            <div className={styles.controls}>
                                <button
                                    type="button"
                                    className={styles.arrowButton}
                                    onClick={() => scrollReviews("left")}
                                    disabled={!canScrollLeft}
                                    aria-label="Previous review"
                                >
                                    <FiChevronLeft
                                        className={styles.arrowIcon}
                                        aria-hidden="true"
                                    />
                                </button>

                                <button
                                    type="button"
                                    className={styles.arrowButton}
                                    onClick={() => scrollReviews("right")}
                                    disabled={!canScrollRight}
                                    aria-label="Next review"
                                >
                                    <FiChevronRight
                                        className={styles.arrowIcon}
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}