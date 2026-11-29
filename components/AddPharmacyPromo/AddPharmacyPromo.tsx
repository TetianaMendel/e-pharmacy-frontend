import Link from "next/link";
import styles from "./AddPharmacyPromo.module.css";

export default function AddPharmacyPromo() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.banner}>
                    <div className={styles.content}>
                        <div className={styles.text}>
                            <h2 className={styles.title}>
                                Add the medicines you need online now
                            </h2>

                            <p className={styles.description}>
                                Enjoy the convenience of having your
                                prescriptions filled from home by connecting
                                with your community pharmacy through our
                                online platform.
                            </p>
                        </div>

                        <Link
                            href="/medicine-store"
                            className={styles.link}
                        >
                            Buy medicine
                        </Link>
                    </div>

                    <div
                        className={styles.image}
                        aria-hidden="true"
                    />
                </div>
            </div>
        </section>
    );
}