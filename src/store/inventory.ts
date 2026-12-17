import type { Product, ProductId, Category } from "./types.js";

const products: Product[] = [];

export function addProduct(product: Product): void {
  products.push(product);
}

export function findById(id: ProductId): Product | undefined {
  return products.find((p) => p.id === id);
}

export function byCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function finalPrice(product: Product): number {
  const discount = product.discountPercent ?? 0;
  return product.price - (product.price * discount) / 100;
}

export function stockValue(): number {
  return products.reduce((sum, p) => sum + finalPrice(p) * p.stock, 0);
}