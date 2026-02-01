import { useState } from "react";
import ChartView from "../components/ChartView";

export default function Analytics() {
  const [date, setDate] = useState("");
  const [chart, setChart] = useState(null);

  const loadAnalytics = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/sarees/analytics/daily?date=${date}`
    );
    const data = await res.json();

    setChart({
      labels: data.map((_, i) => `Saree ${i + 1}`),
      datasets: [
        {
          label: "Likes",
          data: data.map(d => d.likes)
        }
      ]
    });
  };

  return (
    <>
      <h2 style={{ margin: "16px" }}>Daily Saree Analytics</h2>

      <div style={{ margin: "0 16px" }}>
        <input
          type="date"
          onChange={e => setDate(e.target.value)}
        />
        <button
          style={{ marginLeft: "10px" }}
          onClick={loadAnalytics}
        >
          Show Analytics
        </button>
      </div>

      {/* ⭐ THIS IS WHERE YOUR DIV GOES ⭐ */}
      {chart && (
        <div
          style={{
            background: "white",
            margin: "16px",
            padding: "16px",
            borderRadius: "12px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
          }}
        >
          <ChartView chartData={chart} />
        </div>
      )}
    </>
  );
}
