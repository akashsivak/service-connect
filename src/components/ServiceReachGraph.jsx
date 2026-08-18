import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

const ServiceReachGraph = () => {
  const data = [
    { name: "Page A", pv: 0 },
    { name: "Page B", pv: 110 },
    { name: "Page C", pv: 90 },
    { name: "Page D", pv: 160 },
    { name: "Page E", pv: 140 },
    { name: "Page F", pv: 200 },
    { name: "Page G", pv: 150 },
  ];

  return (
        <div className="w-full max-w-8xl h-60 bg-white shadow-xl p-4 flex flex-col gap-4 ">
            <h3 className="text-lg font-semibold">Service Reach </h3>
      <ResponsiveContainer width="100%" height="100%" >
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <YAxis
            domain={[0, 350]}
            ticks={[0, 50, 100, 150, 200, 250, 300, 350]}
            interval={0}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
            />
          <Area
            type="linear"
            dataKey="pv"
            stroke="#8480e2ff"
            strokeWidth={2}
            fill="url(#colorPv)"
            dot={true}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ServiceReachGraph;
