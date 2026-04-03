import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

import { baselineData, farmwiseMockData } from "../utils/baselineData";

const ChartCard = ({ title, data, barColor }) => (
  <div className="bg-white rounded-xl shadow-md p-6 w-full">
    <h3 className="text-lg font-semibold text-gray-800 mb-4">
      {title}
    </h3>

    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="crop" />
        <YAxis />
        <Tooltip />
        <Bar
          dataKey="profit"
          fill={barColor}
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const ImpactComparison = () => {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Impact of FarmWise
      </h2>
      <p className="text-gray-600 mb-6">
        Comparison of average profit per crop with and without FarmWise recommendations
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ChartCard
          title="Without FarmWise (Traditional Choice)"
          data={baselineData}
          barColor="#9CA3AF" // gray
        />
        <ChartCard
          title="With FarmWise (AI Recommendation)"
          data={farmwiseMockData}
          barColor="#22C55E" // green
        />
      </div>
    </section>
  );
};

export default ImpactComparison;