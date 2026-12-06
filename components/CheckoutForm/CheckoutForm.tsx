"use client";

import { useState } from "react";
import { isAxiosError } from "axios";
import * as Yup from "yup";
import toast from "react-hot-toast";

import type { CheckoutRequest } from "@/lib/api/clientApi";
import type { PaymentMethod } from "@/types/cart";

import { useAuthStore } from "@/lib/store/authStore";
import { useCartStore } from "@/lib/store/cartStore";

import styles from "./CheckoutForm.module.css";

type FormErrors = Partial<
  Record<keyof CheckoutRequest, string>
>;

const checkoutSchema: Yup.ObjectSchema<CheckoutRequest> =
  Yup.object({
    name: Yup.string()
      .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(50, "Name must not exceed 50 characters")
      .required("Name is required"),

    email: Yup.string()
      .trim()
      .email("Invalid email address")
      .required("Email is required"),

    phone: Yup.string()
      .trim()
      .required("Phone number is required")
      .matches(
        /^\+380\d{9}$/,
        "Phone number must be in +380XXXXXXXXX format"
      ),

    address: Yup.string()
      .trim()
      .min(5, "Address must contain at least 5 characters")
      .max(250, "Address must not exceed 250 characters")
      .required("Address is required"),

    paymentMethod: Yup.mixed<PaymentMethod>()
      .oneOf(
        ["Cash On Delivery", "Bank"],
        "Invalid payment method"
      )
      .required("Payment method is required"),
  });

export default function CheckoutForm() {
  const user = useAuthStore((state) => state.user);
  const clearUser = useAuthStore((state) => state.clearUser);

  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.total);

  const isLoading = useCartStore(
    (state) => state.isLoading
  );

  const isUpdating = useCartStore(
    (state) => state.isUpdating
  );

  const isCheckingOut = useCartStore(
    (state) => state.isCheckingOut
  );

  const isInitialized = useCartStore(
    (state) => state.isInitialized
  );

  const placeOrder = useCartStore(
    (state) => state.placeOrder
  );

  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  const [errors, setErrors] = useState<FormErrors>({});

  const [values, setValues] = useState<CheckoutRequest>({
    name: user?.username ?? "",
    email: user?.email ?? "",
    phone: "",
    address: "",
    paymentMethod: "Cash On Delivery",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasUnavailableProducts = items.some(
    (item) => item.product === null
  );

  const isDisabled =
    isLoading ||
    isUpdating ||
    isCheckingOut ||
    isSubmitting ||
    !isInitialized;

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;
    const field = name as keyof CheckoutRequest;

    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const handleSubmit = async (formData: FormData) => {
    const cart = useCartStore.getState();

    if (
      isSubmitting ||
      cart.isLoading ||
      cart.isUpdating ||
      cart.isCheckingOut ||
      !cart.isInitialized ||
      cart.items.length === 0 ||
      cart.items.some((item) => item.product === null)
    ) {
      return;
    }

    const currentUser = useAuthStore.getState().user;

    if (!currentUser) return;

    setIsSubmitting(true);
    setErrors({});

    const data = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      address: String(formData.get("address") ?? ""),
      paymentMethod: formData.get("paymentMethod"),
    };

    try {
      const validatedData = await checkoutSchema.validate(
        data,
        {
          abortEarly: false,
        }
      );

      if (useAuthStore.getState().user !== currentUser) {
        return;
      }

      const response = await placeOrder(validatedData);

      if (useAuthStore.getState().user !== currentUser) {
        return;
      }

      toast.success(
        response.message || "Order placed successfully"
      );

      setValues({
        name: currentUser.username,
        email: currentUser.email,
        phone: "",
        address: "",
        paymentMethod: "Cash On Delivery",
      });
    } catch (error) {
      if (useAuthStore.getState().user !== currentUser) {
        return;
      }

      if (error instanceof Yup.ValidationError) {
        const validationErrors: FormErrors = {};

        error.inner.forEach((item) => {
          const field = item.path as keyof CheckoutRequest;

          if (field && !validationErrors[field]) {
            validationErrors[field] = item.message;
          }
        });

        setErrors(validationErrors);
        return;
      }

      if (
        isAxiosError(error) &&
        error.response?.status === 401
      ) {
        clearUser();
        clearCart();
        return;
      }

      const message = isAxiosError(error)
        ? error.response?.data?.message
        : error instanceof Error
          ? error.message
          : undefined;

      toast.error(
        typeof message === "string"
          ? message
          : "Failed to place order. Please check your cart."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className={styles.form}
      action={handleSubmit}
      noValidate
    >
      <div className={styles.shipping}>
        <h2 className={styles.title}>
          Enter shipping info
        </h2>

        <p className={styles.description}>
          Enter your delivery address where you get the
          product. You can also send any other location
          where you send the products.
        </p>

        <div className={styles.fields}>
          <div className={styles.field}>
            <label
              htmlFor="checkout-name"
              className={styles.label}
            >
              Name
            </label>

            <input
              id="checkout-name"
              type="text"
              name="name"
              placeholder="Enter text"
              className={styles.input}
              value={values.name}
              onChange={handleChange}
              autoComplete="name"
              disabled={isDisabled}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name ? "checkout-name-error" : undefined
              }
            />

            {errors.name && (
              <p
                id="checkout-name-error"
                className={styles.error}
                role="alert"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label
              htmlFor="checkout-email"
              className={styles.label}
            >
              Email
            </label>

            <input
              id="checkout-email"
              type="email"
              name="email"
              placeholder="Enter text"
              className={styles.input}
              value={values.email}
              onChange={handleChange}
              autoComplete="email"
              disabled={isDisabled}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "checkout-email-error" : undefined
              }
            />

            {errors.email && (
              <p
                id="checkout-email-error"
                className={styles.error}
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label
              htmlFor="checkout-phone"
              className={styles.label}
            >
              Phone
            </label>

            <input
              id="checkout-phone"
              type="tel"
              name="phone"
              placeholder="Enter text"
              className={styles.input}
              value={values.phone}
              onChange={handleChange}
              autoComplete="tel"
              disabled={isDisabled}
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "checkout-phone-error" : undefined
              }
            />

            {errors.phone && (
              <p
                id="checkout-phone-error"
                className={styles.error}
                role="alert"
              >
                {errors.phone}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label
              htmlFor="checkout-address"
              className={styles.label}
            >
              Address
            </label>

            <input
              id="checkout-address"
              type="text"
              name="address"
              placeholder="Enter text"
              className={styles.input}
              value={values.address}
              onChange={handleChange}
              autoComplete="street-address"
              disabled={isDisabled}
              required
              aria-invalid={Boolean(errors.address)}
              aria-describedby={
                errors.address
                  ? "checkout-address-error"
                  : undefined
              }
            />

            {errors.address && (
              <p
                id="checkout-address-error"
                className={styles.error}
                role="alert"
              >
                {errors.address}
              </p>
            )}
          </div>
        </div>
      </div>

      <fieldset className={styles.payment}>
        <legend className={styles.title}>
          Payment method
        </legend>

        <p className={styles.description}>
          You can pay us in a multiple way in our
          payment gateway system.
        </p>

        <div className={styles.paymentOptions}>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              name="paymentMethod"
              value="Cash On Delivery"
              className={styles.radio}
              checked={
                values.paymentMethod === "Cash On Delivery"
              }
              onChange={handleChange}
              disabled={isDisabled}
              required
            />

            <span>Cash On Delivery</span>
          </label>

          <label className={styles.radioLabel}>
            <input
              type="radio"
              name="paymentMethod"
              value="Bank"
              className={styles.radio}
              checked={values.paymentMethod === "Bank"}
              onChange={handleChange}
              disabled={isDisabled}
              required
            />

            <span>Bank</span>
          </label>
        </div>

        {errors.paymentMethod && (
          <p className={styles.error} role="alert">
            {errors.paymentMethod}
          </p>
        )}
      </fieldset>

      <div className={styles.order}>
        <h2 className={styles.title}>
          Order details
        </h2>

        <p className={styles.description}>
          Shipping and additional costs are calculated
          based on values you have entered.
        </p>

        <div className={styles.total}>
          <span>Total:</span>

          <span aria-live="polite">
            ৳ {total.toFixed(2)}
          </span>
        </div>

        {hasUnavailableProducts && (
          <p className={styles.error} role="alert">
            Some products are no longer available.
          </p>
        )}

        <button
          type="submit"
          className={styles.submitButton}
          disabled={
            isDisabled ||
            items.length === 0 ||
            hasUnavailableProducts
          }
          aria-busy={isSubmitting || isCheckingOut}
        >
          {isSubmitting || isCheckingOut
            ? "Placing order..."
            : "Place order"}
        </button>
      </div>
    </form>
  );
}