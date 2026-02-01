import { Bar } from "react-chartjs-2";
import "chart.js/auto";

export default function ChartView({ chartData }) {
  return (
    <div style={{ maxWidth: "600px", marginTop: "20px" }}>
      <Bar data={chartData} />
    </div>
  );
}
