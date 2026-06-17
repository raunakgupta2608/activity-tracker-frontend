import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function DailyScoreChart({ data }: any) {
  return (
    <LineChart width={600} height={250} data={data}>
      <XAxis dataKey="date" />

      <YAxis />

      <Tooltip />

      <Line type="monotone" dataKey="score" />
    </LineChart>
  );
}
