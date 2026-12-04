"use client";

import { useAuthStore } from "@/lib/store/authStore";
import styles from "./UserNav.module.css";

export default function UserNav() {
  const user = useAuthStore((state) => state.user);

  if (!user) return null;

  const initial = user.username.trim().charAt(0).toUpperCase();

  return (
    <div
      className={styles.avatar}
      aria-label={`User: ${user.username}`}
    >
      {initial}
    </div>
  );
}