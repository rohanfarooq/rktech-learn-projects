let price: number = 9.99;
price = "free";

let user: { name: string; age?: number } = { name: "Ana" };
user.email = "ana@example.com";

function addTax(amount: number, rate: number): number {
  return amount * (1 + rate);
}
addTax("100", 0.17);

let payment: "paid" | "unpaid" = "unpaid";
payment = "pending";
console.log(price, user, payment);
