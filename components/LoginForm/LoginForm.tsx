"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import * as Yup from "yup";
import toast from "react-hot-toast";
import axios from "axios";
import { login, getUserInfo } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";
import styles from "./LoginForm.module.css";

interface LoginFormProps {
  variant?: "page" | "modal";
  onSuccess?: () => void;
  onSwitchMode?: () => void;
}

const loginSchema = Yup.object({
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email address"),

  password: Yup.string()
    .required("Password is required"),
});

const getRedirectPath = (next: string | null): string => {
  if (!next) return "/";

  if (next === "/cart" || next.startsWith("/cart?")) {
    return next;
  }

  return "/";
};

export default function LoginForm({
  variant = "page",
  onSuccess,
  onSwitchMode,
}: LoginFormProps) {
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const isModal = variant === "modal";

  const handleSubmit = async (formData: FormData) => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const formValues = Object.fromEntries(formData);

      const validatedValues = await loginSchema.validate(
        formValues,
        {
          abortEarly: false,
        }
      );

      const searchParams = new URLSearchParams(
        window.location.search
      );

      const redirectPath = getRedirectPath(
        searchParams.get("next")
      );

      await login(validatedValues);

      try {
        const user = await getUserInfo();
        setUser(user);
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          error.response?.status === 401
        ) {
          clearUser();

          toast.error(
            "Session verification failed. Please log in again."
          );

          return;
        }

        toast.error(
          "Login successful, but session verification failed."
        );

        if (isModal) {
          window.location.reload();
        } else {
          window.location.replace(redirectPath);
        }

        return;
      }

      toast.success("Login successful");

      if (isModal) {
        onSuccess?.();
        router.refresh();
        return;
      }

      router.replace(redirectPath);
      router.refresh();
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        error.inner.forEach(({ path, message }) => {
          toast.error(message, {
            id: `login-${path}`,
          });
        });

        return;
      }

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Login failed. Please try again."
        );

        return;
      }

      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className={`${styles.form} ${
        isModal ? styles.modalForm : ""
      }`}
      action={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      <div className={styles.fields}>
        <input
          className={styles.input}
          type="email"
          name="email"
          placeholder="Email address"
          aria-label="Email address"
          autoComplete="email"
          value={values.email}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              email: event.target.value,
            }))
          }
        />

        <input
          className={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          aria-label="Password"
          autoComplete="current-password"
          value={values.password}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              password: event.target.value,
            }))
          }
        />
      </div>

      <div className={styles.actions}>
        <button
          className={styles.button}
          type="submit"
          disabled={isSubmitting}
        >
          Log in
        </button>

        {isModal ? (
          <button
            className={styles.link}
            type="button"
            onClick={onSwitchMode}
            disabled={isSubmitting}
          >
            Don&apos;t have an account?
          </button>
        ) : (
          <Link href="/register" className={styles.link}>
            Don&apos;t have an account?
          </Link>
        )}
      </div>
    </form>
  );
}