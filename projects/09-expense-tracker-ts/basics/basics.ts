// TypeScript basics in 3 minutes (checked with the real compiler: npx tsc --noEmit --strict basics.ts)
let city: string = "Lahore";
let price: number = 9.99;
let isPaid: boolean = false;
let total = 120; // inferred: number

let prices: number[] = [9.99, 4.5, 20];
let names: string[] = ["Ana", "Ali"];

let user: { name: string; age?: number } = { name: "Ana" };

function addTax(amount: number, rate: number): number {
  return amount * (1 + rate);
}

let payment: "paid" | "unpaid" = "unpaid";

function first<T>(list: T[]): T | undefined {
  return list[0];
}
const cheapest = first(prices); // number | undefined
const firstName = first(names); // string | undefined

console.log(city, price, isPaid, total, user, addTax(100, 0.17), payment, cheapest, firstName);
