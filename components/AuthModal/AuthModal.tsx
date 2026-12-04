"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import LoginForm from "../LoginForm/LoginForm";
import RegisterForm from "../RegisterForm/RegisterForm";
import styles from "./AuthModal.module.css";

type AuthMode = "login" | "register";

interface AuthModalProps {
  initialMode?: AuthMode;
  onClose: () => void;
}

export default function AuthModal({
  initialMode = "login",
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const descriptionId = useId();

  const isLogin = mode === "login";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.content}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close modal"
          autoFocus
        >
          <FiX className={styles.closeIcon} aria-hidden="true" />
        </button>

        <div className={styles.text}>
          <h2 id={titleId} className={styles.title}>
            {isLogin ? "Log in to your account" : "Sign Up"}
          </h2>

          <p id={descriptionId} className={styles.description}>
            {isLogin
              ? "Please login to your account before continuing."
              : "Before proceeding, please register on our site."}
          </p>
        </div>

        {isLogin ? (
          <LoginForm
            variant="modal"
            onSuccess={onClose}
            onSwitchMode={() => setMode("register")}
          />
        ) : (
          <RegisterForm
            variant="modal"
            onSuccess={onClose}
            onSwitchMode={() => setMode("login")}
          />
        )}
      </div>
    </dialog>
  );
}