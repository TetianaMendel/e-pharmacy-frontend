"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { FiAlignJustify } from "react-icons/fi";
import toast from "react-hot-toast";

import Logo from "../Logo/Logo";
import Navigation from "../Navigation/Navigation";
import MobileMenu from "../MobileMenu/MobileMenu";
import UserNav from "../UserNav/UserNav";
import CartButton from "../CartButton/CartButton";

import { logout } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );

  const clearUser = useAuthStore(
    (state) => state.clearUser
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isHomePage = pathname === "/";

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await logout();

      clearUser();
      closeMenu();

      toast.success("Logout successful");

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);

      toast.error("Logout failed. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header
      className={`${styles.header} ${
        isHomePage ? styles.homeHeader : ""
      }`}
    >
      <div className={`container ${styles.wrapper}`}>
        <Logo variant={isHomePage ? "light" : "dark"} />

        <Navigation variant="header" />

        <div className={styles.headerActions}>
          {isInitialized && (
            <>
              {isAuthenticated ? (
                <>
                  <div className={styles.userActions}>
                    <CartButton />
                    <UserNav />
                  </div>

                  <div className={styles.authLinks}>
                    <button
                      type="button"
                      className={styles.logoutButton}
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      aria-busy={isLoggingOut}
                    >
                      Log out
                    </button>
                  </div>
                </>
              ) : (
                <div className={styles.authLinks}>
                  <Link
                    href="/register"
                    className={styles.registerLink}
                  >
                    Register
                  </Link>

                  <Link
                    href="/login"
                    className={styles.loginLink}
                  >
                    Login
                  </Link>
                </div>
              )}
            </>
          )}

          <button
            type="button"
            className={styles.menuButton}
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
          >
            <FiAlignJustify
              className={styles.menuIcon}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <MobileMenu
          onClose={closeMenu}
          isAuthenticated={isAuthenticated}
          isInitialized={isInitialized}
          isLoggingOut={isLoggingOut}
          onLogout={handleLogout}
        />
      )}
    </header>
  );
}