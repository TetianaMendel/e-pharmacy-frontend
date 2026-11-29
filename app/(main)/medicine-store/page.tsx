import MedicineStoreList from "@/components/MedicineStoreList/MedicineStoreList";
import styles from "./page.module.css";

export default function MedicineStorePage() {
    return (
        <section className={styles.section}>
            <div className="container">
                <h1 className={styles.title}>
                    Medicine store
                </h1>

                <MedicineStoreList />
            </div>
        </section>
    );
}