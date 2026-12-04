import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { Transaction } from "../types.ts";
import { formatMoney, spendingByCategory } from "../utils.ts";
import Card from "./Card.tsx";

interface SpendingChartProps {
  transactions: Transaction[];
}

export default function SpendingChart({ transactions }: SpendingChartProps) {
  const data = spendingByCategory(transactions);

  return (
    <Card title="Spending by category" id="chart">
      {data.length === 0 ? (
        <p className="py-24 text-center text-slate-500">No expenses to show yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} />
            <Tooltip formatter={(value) => formatMoney(Number(value))} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
