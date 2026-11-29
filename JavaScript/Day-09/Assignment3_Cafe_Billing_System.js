/**
 * Assignment 3 – Cafe Billing System
 * Create a cafe billing application using functions.
 */
const products = [
  { name: "Coffee", price: 100, quantity: 2 },
  { name: "Pizza", price: 250, quantity: 2 },
  { name: "Burger", price: 150, quantity: 1 },
  { name: "Sandwich", price: 120, quantity: 3 },
];

/**
 * Create these functions:
    1. calculateSubtotal() – Calculate total product amount.
    2. calculateGST() – Calculate 5% GST.
    3. applyDiscount() – Apply a 10% discount.
    4. generateFinalBill() – Return the final bill.
 */

// 1. calculateSubtotal() – Calculate total product amount.
const calculateSubtotal = () => {
  return products.reduce((sum, product) => {
    return sum + product.price * product.quantity;
  }, 0);
};

// 2. calculateGST() – Calculate 5% GST.
const calculateGST = (taxableAmount) => {
  return (taxableAmount * 5) / 100;
};

// 3. applyDiscount() – Apply a 10% discount.
const applyDiscount = (total, discountPercentage = 10) => {
  const discountAmount = (total * discountPercentage) / 100;
  return {
    discountAmount,
    discountedTotal: total - discountAmount,
  };
};

// 4. generateFinalBill() – Return the final bill.
const generateFinalBill = () => {
  const subTotal = calculateSubtotal();

  const discountResult = applyDiscount(subTotal);

  const taxableAmount = discountResult.discountedTotal;

  const gst = calculateGST(taxableAmount);

  const finalAmount = taxableAmount + gst;

  return {
    subTotal,
    discountResult,
    taxableAmount,
    gst,
    finalAmount,
  };
};

console.log("Generate Final Bill:", generateFinalBill());
