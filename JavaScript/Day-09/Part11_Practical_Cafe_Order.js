/**
 * 11. Practical MERN application
    Now let's combine what we learned.
    Imagine you're developing a MOCHA Cafe ordering system.
    You have products, and you want to calculate the customer's bill.
 */
const products = [
  {
    id: 1,
    name: "Coffee",
    price: 100,
    quantity: 2,
  },
  {
    id: 2,
    name: "Pizza",
    price: 250,
    quantity: 1,
  },
  {
    id: 3,
    name: "Burger",
    price: 150,
    quantity: 3,
  },
];

// Calculate individual product totals
const calculateProductTotal = (product) => {
  return product.price * product.quantity;
};

// Calculate complete order total
const orderTotal = products.reduce((sum, product) => {
  return sum + calculateProductTotal(product);
}, 0);

// Apply discount
const applyDiscount = (total, discountPercentage = 0) => {
  return total - (total * discountPercentage) / 100;
};

// Generate final bill
const generateBill = () => {
  const finalAmount = applyDiscount(orderTotal, 10);
  return {
    total: orderTotal,
    discount: orderTotal - finalAmount,
    finalAmount: finalAmount,
  };
};

console.log("Generate Bill:", generateBill());
