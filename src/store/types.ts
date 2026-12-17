export type ProductId = number | string;                    // union
export type Category = "electronics" | "books" | "food";   // only these 3 values

export enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

export interface Product {
  id: ProductId;
  name: string;
  price: number;
  category: Category;
  stock: number;
  discountPercent?: number; // optional
}

export interface Order {
  id: number;
  items: Product[];
  status: OrderStatus;
}