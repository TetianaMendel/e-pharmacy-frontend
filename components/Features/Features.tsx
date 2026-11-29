import { FiZap } from "react-icons/fi";
import styles from "./Features.module.css";

const features = [
    "Take user orders form online",
    "Create your shop profile",
    "Manage your store",
    "Get more orders",
    "Storage shed",
];

export default function Features() {
    return (
        <section className={styles.section}>
            <div className="container">
                <h2 className="visually-hidden">
                    Platform features
                </h2>

                <ul className={styles.list}>
                    {features.map((feature) => (
                        <li
                            key={feature}
                            className={styles.item}
                        >
                            <FiZap
                                className={styles.icon}
                                aria-hidden="true"
                            />

                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}