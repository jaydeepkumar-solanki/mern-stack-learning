/**
 * Assignment 5 – Closure Challenge
    Create a function called createBankAccount().
    Requirements:
    - Initial balance should be ₹1,000.
    - Create an inner function deposit().
    - Create an inner function withdraw().
    - Create an inner function getBalance().
    - Balance should not be directly accessible from outside.
 */

const createBankAccount = (balance = 1000) => {
  const deposit = (amount) => {
    balance = balance + amount;
    return balance;
  };

  const withdraw = (amount) => {
    balance = balance - amount;
    return balance;
  };

  const getBalance = () => {
    return balance;
  };

  return {
    deposit,
    withdraw,
    getBalance,
  };
};

const account = createBankAccount();
// console.log(account.balance); // we cant access directly 
account.deposit(500);
account.withdraw(100);

console.log("Balance:", account.getBalance());
