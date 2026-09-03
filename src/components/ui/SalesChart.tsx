"use client";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// #region Sample data
const data = [
  {
    name: "Page A",
    uv: 400,
    pv: 2400,
    amt: 2400,
  },
  {
    name: "Page B",
    uv: 300,
    pv: 4567,
    amt: 2400,
  },
  {
    name: "Page C",
    uv: 320,
    pv: 1398,
    amt: 2400,
  },
  {
    name: "Page D",
    uv: 200,
    pv: 9800,
    amt: 2400,
  },
  {
    name: "Page E",
    uv: 278,
    pv: 3908,
    amt: 2400,
  },
  {
    name: "Page F",
    uv: 189,
    pv: 4800,
    amt: 2400,
  },
];

type SalesChartProps = {
  date: string;
  revenue: number;
};

// #endregion
export default function SalesChart({
  salesChart,
}: {
  salesChart: SalesChartProps[];
}) {
  return (
    <div className="w-full overflow-x-auto">
      <LineChart
        style={{ width: "100%", aspectRatio: 1.618, maxWidth: 600, minWidth: 300 }}
        responsive
        data={salesChart}
        margin={{
          top: 20,
          right: 10,
          bottom: 5,
          left: 10,
        }}
      >
        <CartesianGrid strokeDasharray="5 5" />
        <Line type="monotone" dataKey="revenue" strokeWidth={2} />
        <XAxis dataKey={"date"} />
        <YAxis />
        <Tooltip />
      </LineChart>
    </div>
  );
}
