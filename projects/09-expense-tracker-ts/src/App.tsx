import { useState } from "react";
import MonthlyChart from "./components/MonthlyChart.tsx";
import SpendingChart from "./components/SpendingChart.tsx";
import Summary from "./components/Summary.tsx";
import TransactionForm from "./components/TransactionForm.tsx";
import TransactionList from "./components/TransactionList.tsx";
import { useLocalStorage } from "./hooks/useLocalStorage.ts";
import type { NewTransaction, Transaction } from "./types.ts";
import { isTransaction, monthLabel } from "./utils.ts";

const STORAGE_KEY = "expense-tracker-ts-transactions";

function isTransactionList(value: unknown): value is Transaction[] {
  return Array.isArray(value) && value.every(isTransaction);
}

export default function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(STORAGE_KEY, [], isTransactionList);
  const [month, setMonth] = useState<string>("all");

  function addTransaction(t: NewTransaction) {
    setTransactions((prev) => [{ ...t, id: crypto.randomUUID() }, ...prev]);
  }

  function deleteTransaction(id: string) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  const months = [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort().reverse();
  const activeMonth = months.includes(month) ? month : "all";
  const shown = activeMonth === "all" ? transactions : transactions.filter((t) => t.date.startsWith(activeMonth));

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-800">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">
            Expense Tracker <span className="rounded-md bg-blue-600 px-2 py-0.5 align-middle text-base text-white">TS</span>
          </h1>
          <select
            id="month"
            value={activeMonth}
            onChange={(e) => setMonth(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2"
          >
            <option value="all">All months</option>
            {months.map((m) => (
              <option key={m} value={m}>{monthLabel(m)}</option>
            ))}
          </select>
        </header>

        <Summary transactions={shown} />

        <div className="grid gap-6 md:grid-cols-2">
          <TransactionForm onAdd={addTransaction} />
          <SpendingChart transactions={shown} />
        </div>

        <MonthlyChart transactions={transactions} />

        <TransactionList transactions={shown} onDelete={deleteTransaction} />
      </div>
    </main>
  );
}
