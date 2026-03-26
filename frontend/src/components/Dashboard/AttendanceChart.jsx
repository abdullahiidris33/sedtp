import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function AttendanceChart({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="card p-3 shadow-sm">
        <p className="text-muted mb-0">No chart data available</p>
      </div>
    );
  }

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="mb-3">Attendance Trend</h5>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#4f46e5"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AttendanceChart;