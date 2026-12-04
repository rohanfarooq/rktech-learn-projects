import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Category, NewTransaction, TransactionType } from "../types.ts";
import { CATEGORIES, today } from "../utils.ts";
import Card from "./Card.tsx";

interface TransactionFormProps {
  onAdd: (transaction: NewTransaction) => void;
}

export default function TransactionForm({ onAdd }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>("expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(""); // what's in the box: always a string
  const [category, setCategory] = useState<Category>(CATEGORIES.expense[0]);
  const [date, setDate] = useState(today());
  const [error, setError] = useState<string | null>(null);

  function changeType(newType: TransactionType) {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = Number(amount); // "ten" -> NaN, "10" -> 10
    if (description.trim() === "") {
      setError("Please add a description.");
      return;
    }
    if (!Number.isFinite(value) || value <= 0) {
      setError("Amount must be a number above 0.");
      return;
    }
    onAdd({ type, description: description.trim(), amount: value, category, date });
    setDescription("");
    setAmount("");
    setError(null);
  }

  function handleAmount(e: ChangeEvent<HTMLInputElement>) {
    setAmount(e.target.value);
  }

  const tab = (t: TransactionType) =>
    `flex-1 rounded-lg py-2 font-semibold ${
      type === t ? (t === "expense" ? "bg-red-500 text-white" : "bg-emerald-500 text-white") : "bg-slate-100 text-slate-600"
    }`;

  return (
    <Card title="Add a transaction">
      <form id="tx-form" onSubmit={handleSubmit} className="space-y-3">
        <div className="flex gap-2">
          <button type="button" className={tab("expense")} onClick={() => changeType("expense")}>Expense</button>
          <button type="button" className={tab("income")} onClick={() => changeType("income")}>Income</button>
        </div>
        <input
          id="description"
          placeholder="Description, e.g. Groceries"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            id="amount"
            inputMode="decimal"
            placeholder="Amount, e.g. 10"
            value={amount}
            onChange={handleAmount}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </div>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        >
          {CATEGORIES[type].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {error && <p id="form-error" className="text-sm font-semibold text-red-600">{error}</p>}
        <button className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700">Add</button>
      </form>
    </Card>
  );
}
