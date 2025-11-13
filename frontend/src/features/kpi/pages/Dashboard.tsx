import { useState } from "react";
import { useAvgLOS } from "../hooks";
import KpiCard from "../components/KpiCard";

export default function Dashboard() {
  const [userId, setUserId] = useState("1470");
  const { data, isLoading, error } = useAvgLOS(userId);

  return (
    <div style={{ padding: 24 }}>
      <h2>Snowflake KPI Dashboard</h2>

      <label>
        CDI User ID:{" "}
        <input
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={{ padding: 8, border: "1px solid #ccc" }}
        />
      </label>

      <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
        <KpiCard label="Avg LOS" value={data?.avgLOS} loading={isLoading} error={(error as any)?.message} />
        <KpiCard label="Avg GMLOS" value={data?.avgGMLOS} loading={isLoading} error={(error as any)?.message} />
      </div>
    </div>
  );
}
