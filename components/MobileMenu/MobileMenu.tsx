"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FiX } from "react-icons/fi";
import Navigation from "../Navigation/Navigation";
import styles from "./MobileMenu.module.css";

interface MobileMenuProps {
  onClose: () => void;
  isAuthenticated: boolean;
  isInitialized: boolean;
  isLoggingOut: boolean;
  onLogout: () => Promise<void>;
}

export default function MobileMenu({
  onClose,
  isAuthenticated,
  isInitialized,
  isLoggingOut,
  onLogout,
}: MobileMenuProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.menu}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close menu"
          autoFocus
        >
          <FiX size={32} />
        </button>

        <div className={styles.navigation}>
          <Navigation
            variant="menu"
            onNavigate={onClose}
          />
        </div>

        {isInitialized && (
          <div className={styles.authLinks}>
            {isAuthenticated ? (
              <button
                type="button"
                className={styles.logoutLink}
                onClick={onLogout}
                disabled={isLoggingOut}
                aria-busy={isLoggingOut}
              >
                Log out
              </button>
            ) : (
              <>
                <Link
                  href="/register"
                  className={styles.registerLink}
                  onClick={onClose}
                >
                  Register
                </Link>

                <Link
                  href="/login"
                  className={styles.loginLink}
                  onClick={onClose}
                >
                  Login
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}