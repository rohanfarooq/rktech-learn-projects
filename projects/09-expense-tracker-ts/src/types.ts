// The shape of our data, written once and checked everywhere.

// A union type: only these two strings are allowed.
export type TransactionType = "expense" | "income";

export const EXPENSE_CATEGORIES = ["Food", "Transport", "Rent", "Bills", "Shopping", "Fun", "Other"] as const;
export const INCOME_CATEGORIES = ["Salary", "Freelance", "Gift", "Other"] as const;

// "Food" | "Transport" | ... made from the arrays above
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];
export type IncomeCategory = (typeof INCOME_CATEGORIES)[number];
export type Category = ExpenseCategory | IncomeCategory;

// An interface describes an object.
export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  amount: number; // always a number, never "ten"
  category: Category;
  date: string; // "YYYY-MM-DD"
}

// A new transaction before it has an id
export type NewTransaction = Omit<Transaction, "id">;

// One slice of the pie chart / one bar
export interface ChartPoint {
  name: string;
  value: number;
  fill: string;
}
