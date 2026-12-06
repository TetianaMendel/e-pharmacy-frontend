import type { Product } from "./product";

export type CartProduct = Pick<
  Product,
  | "_id"
  | "name"
  | "photo"
  | "price"
  | "suppliers"
  | "stock"
  | "category"
>;

export interface CartItem {
  product: CartProduct | null;
  quantity: number;
}

export type PaymentMethod = "Cash On Delivery" | "Bank";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}