import type { Transaction } from "../types.ts";
import { formatMoney, sumAmounts } from "../utils.ts";

interface SummaryProps {
  transactions: Transaction[];
}

export default function Summary({ transactions }: SummaryProps) {
  const income = sumAmounts(transactions, "income");
  const expenses = sumAmounts(transactions, "expense");
  const balance = income - expenses;

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Balance</p>
        <p id="balance" className={`text-3xl font-bold ${balance < 0 ? "text-red-600" : "text-slate-900"}`}>
          {formatMoney(balance)}
        </p>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Income</p>
        <p id="income" className="text-3xl font-bold text-emerald-600">{formatMoney(income)}</p>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Expenses</p>
        <p id="expenses" className="text-3xl font-bold text-red-600">{formatMoney(expenses)}</p>
      </div>
    </section>
  );
}
