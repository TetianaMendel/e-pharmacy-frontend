import { User } from "@/types/user";
import { Product } from "@/types/product";
import { Store } from "@/types/store";
import type { Review } from "@/types/review";
import type { ProductReview } from "@/types/productReview";
import type { CartItem, Order, PaymentMethod } from "@/types/cart";
import { nextServer } from "./api";

export type RegisterRequest = {
    email: string;
    password: string;
    username: string;
    phone: string;
};

export type LoginRequest = {
    email: string;
    password: string;
};

export type LoginResponse = {
    message: string;
};

export const register = async (data: RegisterRequest) => {
    const response = await nextServer.post<User>(
        "/auth/register",
        data
    );

    return response.data;
};

export const login = async (data: LoginRequest) => {
    const response = await nextServer.post<LoginResponse>(
        "/auth/login",
        data
    );

    return response.data;
};

export interface ProductsResponse {
    products: Product[];
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
}

export interface ProductsParams {
    search?: string;
    category?: string;
    discount?: number;
    page?: number;
}

export const getProducts = async (
    params: ProductsParams = {}
) => {
    const response = await nextServer.get<ProductsResponse>(
        "/products",
        { params }
    );

    return response.data;
};

export const getProductById = async (id: string) => {
  const response = await nextServer.get<Product>(
    `/products/${encodeURIComponent(id)}`
  );

  return response.data;
};

export const getCategories = async () => {
    const response = await nextServer.get<string[]>(
        "/products/categories"
    );

    return response.data;
};

export const getNearestStores = async () => {
    const response = await nextServer.get<Store[]>(
        "/stores/nearest"
    );

    return response.data;
};

export const getStoreById = async (
    id: string,
): Promise<Store> => {
    const { data } = await nextServer.get<Store>(
        `/stores/${encodeURIComponent(id)}`,
    );

    return data;
};

export const getReviews = async () => {
    const response = await nextServer.get<Review[]>(
        "/reviews"
    );

    return response.data;
};

export const getStores = async () => {
    const response = await nextServer.get<Store[]>(
        "/stores"
    );

    return response.data;
};

export interface ProductReviewsResponse {
  reviews: ProductReview[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
  averageRating: number | null;
}

export interface ProductReviewsParams {
  page?: number;
}


export const getProductReviews = async (
  id: string,
  params: ProductReviewsParams = {}
) => {
  const response = await nextServer.get<ProductReviewsResponse>(
    `/products/${encodeURIComponent(id)}/reviews`,
    { params }
  );

  return response.data;
};


export const getUserInfo = async () => {
  const response = await nextServer.get<User>(
    "/auth/user-info"
  );

  return response.data;
};

export const logout = async () => {
  const response = await nextServer.post<{ message: string }>(
    "/auth/logout"
  );

  return response.data;
};

export interface CartResponse {
  items: CartItem[];
  total: number;
}

export interface UpdateCartRequest {
  productId: string;
  quantity: number;
}

export interface UpdateCartResponse {
  message: string;
}

export interface CheckoutRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
}

export interface CheckoutResponse {
  message: string;
  order: Order;
}

export const getCart = async (): Promise<CartResponse> => {
  const { data } = await nextServer.get<CartResponse>("/cart");

  return data;
};

export const updateCart = async (
  body: UpdateCartRequest
): Promise<UpdateCartResponse> => {
  const { data } = await nextServer.put<UpdateCartResponse>(
    "/cart/update",
    body
  );

  return data;
};

export const checkout = async (
  body: CheckoutRequest
): Promise<CheckoutResponse> => {
  const { data } = await nextServer.post<CheckoutResponse>(
    "/cart/checkout",
    body
  );

  return data;
};

