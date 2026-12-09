"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { getStores } from "@/lib/api/clientApi";
import { Store } from "@/types/store";
import StoreCard from "@/components/StoreCard/StoreCard";
import Loader from "@/components/Loader/Loader";
import styles from "./MedicineStoreList.module.css";

const STORES_PER_SLIDE = 9;

export default function MedicineStoreList() {
    const [stores, setStores] = useState<Store[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ignore = false;

        const fetchStores = async () => {
            try {
                const data = await getStores();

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

    const slides = Array.from(
        { length: Math.ceil(stores.length / STORES_PER_SLIDE) },
        (_, index) =>
            stores.slice(
                index * STORES_PER_SLIDE,
                (index + 1) * STORES_PER_SLIDE
            )
    );

    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        const updateScrollState = () => {
            const { scrollLeft, scrollWidth, clientWidth } = carousel;

            setCanScrollLeft(scrollLeft > 1);

            setCanScrollRight(
                scrollLeft + clientWidth < scrollWidth - 1
            );
        };

        updateScrollState();

        carousel.addEventListener("scroll", updateScrollState);

        const resizeObserver = new ResizeObserver(updateScrollState);

        resizeObserver.observe(carousel);

        return () => {
            carousel.removeEventListener(
                "scroll",
                updateScrollState
            );

            resizeObserver.disconnect();
        };
    }, [stores.length, isLoading]);

    const scrollCarousel = (direction: "left" | "right") => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        carousel.scrollBy({
            left:
                direction === "left"
                    ? -carousel.clientWidth
                    : carousel.clientWidth,
            behavior: "smooth",
        });
    };

    if (isLoading) {
        return <Loader />;
    }

    if (error) {
        return <p className={styles.message}>{error}</p>;
    }

    if (stores.length === 0) {
        return (
            <p className={styles.message}>
                No medicine stores found.
            </p>
        );
    }

    return (
        <div className={styles.wrapper}>
            <div
                ref={carouselRef}
                className={styles.carousel}
                tabIndex={0}
                aria-label="Medicine stores carousel"
                role="region"
            >
                {slides.map((slide, index) => (
                    <ul
                        key={index}
                        className={styles.list}
                        aria-label={`Medicine stores group ${index + 1}`}
                    >
                        {slide.map((store) => (
                            <StoreCard
                                key={store._id}
                                store={store}
                                variant="catalog"
                            />
                        ))}
                    </ul>
                ))}
            </div>

            {slides.length > 1 && (
                <div className={styles.controls}>
                    <button
                        type="button"
                        className={styles.controlButton}
                        onClick={() => scrollCarousel("left")}
                        disabled={!canScrollLeft}
                        aria-label="Previous medicine stores"
                    >
                        <FiChevronLeft
                            className={styles.controlIcon}
                            aria-hidden="true"
                        />
                    </button>

                    <button
                        type="button"
                        className={styles.controlButton}
                        onClick={() => scrollCarousel("right")}
                        disabled={!canScrollRight}
                        aria-label="Next medicine stores"
                    >
                        <FiChevronRight
                            className={styles.controlIcon}
                            aria-hidden="true"
                        />
                    </button>
                </div>
            )}
        </div>
    );
}