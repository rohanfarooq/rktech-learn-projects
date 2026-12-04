import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Transaction } from "../types.ts";
import { formatMoney, monthLabel, totalsByMonth } from "../utils.ts";
import Card from "./Card.tsx";

interface MonthlyChartProps {
  transactions: Transaction[];
}

export default function MonthlyChart({ transactions }: MonthlyChartProps) {
  const data = totalsByMonth(transactions).map((row) => ({ ...row, label: monthLabel(row.month).slice(0, 3) }));

  return (
    <Card title="Income vs expenses by month" id="monthly">
      {data.length === 0 ? (
        <p className="py-24 text-center text-slate-500">Add a transaction to see your months.</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip formatter={(value) => formatMoney(Number(value))} />
            <Legend />
            <Bar dataKey="income" name="Income" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={56} />
            <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[6, 6, 0, 0]} maxBarSize={56} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
