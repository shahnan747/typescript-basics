// order.js - an order summary with 5 hidden bugs. JavaScript will not warn you.
const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
  ];
  
  function findProduct(id) {
    return products.find((p) => p.id === id);
  }
  
  function addTax(price, taxRate) {
    return price + price * taxRate;
  }
  
  function shippingFee(total, isExpress) {
    return isExpress ? total + 50 : total;
  }
  
  const customer = { name: "Asha", email: "asha@example.com" };
  
  const giftWrap = "20"; // came from a form field, so it is text
  const laptop = findProduct(1);
  const subtotal = laptop.price + giftWrap;
  console.log("Subtotal:", subtotal);
  
  const withTax = addTax(subtotal);
  console.log("With tax:", withTax);
  
  console.log("Send receipt to:", customer.emial);
  
  const finalTotal = shippingFee(1000, "no");
  console.log("Final total:", finalTotal);
  
  const tablet = findProduct(3);
  console.log("Tablet price:", tablet.price);