interface Product {
    id: number;
    name: string;
    price: number;
  }
  
  interface Customer {
    name: string;
    email: string;
  }
  
  const products: Product[] = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "tablet", price:900}
  ];
  
  function findProduct(id: number): Product | undefined {
    return products.find((p) => p.id === id);
  }
  
  function addTax(price: number, taxRate: number): number {
    return price + price * taxRate;
  }
  
  function shippingFee(total: number, isExpress: boolean): number {
    return isExpress ? total + 50 : total;
  }
  
  const customer: Customer = { name: "Asha", email: "asha@example.com" };
  
  const giftWrap = 20; // came from a form field, so it is text
  const laptop = findProduct(1);
  if(!laptop){
    throw new Error("Laptop not found")
 }

  const subtotal: number = laptop.price + giftWrap;
  console.log("Laptop Price:", subtotal);

  const withTax = addTax(subtotal, 0.1);
  console.log("With tax:", withTax);
  
  console.log("Send receipt to:", customer.email);
  
  const finalTotal = shippingFee(1000, false);
  console.log("Final total:", finalTotal);
  
  const tablet = findProduct(3);
  if (tablet) {
  console.log("Tablet price:", tablet.price);
  } else {
    console.log("Product 3 not found");
  }