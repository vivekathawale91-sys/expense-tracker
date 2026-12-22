import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "./ExpenseChart.scss";

const data = [
  { month: "Jan", expense: 12000 },
  { month: "Feb", expense: 18000 },
  { month: "Mar", expense: 14000 },
  { month: "Apr", expense: 22000 },
  { month: "May", expense: 16000 },
  { month: "Jun", expense: 25000 }
];

function ExpenseChart() {
  return (
    <div className="expense-chart">

      <h3>Expense Overview</h3>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>

          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />

          <Bar
            dataKey="expense"
            fill="#8067ee"
            radius={[6, 6, 0, 0]}
          />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ExpenseChart;