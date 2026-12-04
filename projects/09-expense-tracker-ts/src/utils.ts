import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "./types.ts";
import type { Category, ChartPoint, Transaction, TransactionType } from "./types.ts";

export const CATEGORIES: Record<TransactionType, readonly Category[]> = {
  expense: EXPENSE_CATEGORIES,
  income: INCOME_CATEGORIES,
};

export const COLORS: Record<Category, string> = {
  Food: "#f97316",
  Transport: "#3b82f6",
  Rent: "#8b5cf6",
  Bills: "#ef4444",
  Shopping: "#ec4899",
  Fun: "#10b981",
  Other: "#64748b",
  Salary: "#059669",
  Freelance: "#0ea5e9",
  Gift: "#eab308",
};

export function formatMoney(amount: number): string {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

// "2026-11" -> "November 2026"
export function monthLabel(key: string): string {
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month - 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

// today's date as "YYYY-MM-DD" (the format of <input type="date">)
export function today(): string {
  return new Date().toLocaleDateString("en-CA");
}

export function sumAmounts(list: Transaction[], type: TransactionType): number {
  return list.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0);
}

// Group expenses by category for the pie chart
export function spendingByCategory(list: Transaction[]): ChartPoint[] {
  const totals: Partial<Record<Category, number>> = {};
  for (const t of list) {
    if (t.type === "expense") {
      totals[t.category] = (totals[t.category] ?? 0) + t.amount;
    }
  }
  return (Object.entries(totals) as [Category, number][]).map(([name, value]) => ({
    name,
    value,
    fill: COLORS[name],
  }));
}

// Income vs expenses per month for the bar chart, oldest month first
export interface MonthTotals {
  month: string;
  income: number;
  expenses: number;
}
export function totalsByMonth(list: Transaction[]): MonthTotals[] {
  const map = new Map<string, MonthTotals>();
  for (const t of list) {
    const key = t.date.slice(0, 7);
    const row = map.get(key) ?? { month: key, income: 0, expenses: 0 };
    if (t.type === "income") row.income += t.amount;
    else row.expenses += t.amount;
    map.set(key, row);
  }
  return [...map.values()].sort((a, b) => a.month.localeCompare(b.month));
}

// Data from localStorage is unknown: check it before trusting it (a type guard)
export function isTransaction(value: unknown): value is Transaction {
  if (typeof value !== "object" || value === null) return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    (t.type === "expense" || t.type === "income") &&
    typeof t.description === "string" &&
    typeof t.amount === "number" &&
    Number.isFinite(t.amount) &&
    typeof t.category === "string" &&
    t.category in COLORS &&
    typeof t.date === "string"
  );
}
