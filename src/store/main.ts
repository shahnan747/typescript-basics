import { OrderStatus, type Order } from "./types.js";
import { addProduct, findById, byCategory, finalPrice, stockValue } from "./inventory.js";

addProduct({ id: 1, name: "Laptop", price: 1000, category: "electronics", stock: 5 });
addProduct({ id: "BK-01", name: "TypeScript Book", price: 40, category: "books", stock: 20, discountPercent: 10 });
addProduct({ id: 3, name: "Rice 5kg", price: 12, category: "food", stock: 50 });

const book = findById("BK-01");
if(book) {
  console.log(`${book.name} costs ${finalPrice(book)} after discount`);
}

console.log("Electronics:", byCategory("electronics").map((p) => p.name));
console.log("Total stock value:", stockValue());

const order: Order = { id: 101, items: [], status: OrderStatus.Pending };
if (book) {
  order.items.push(book);
}
order.status = OrderStatus.Shipped;
console.log(`Order ${order.id} is ${order.status} with ${order.items.length} item(s)`);