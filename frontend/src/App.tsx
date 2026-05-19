import { useEffect, useState } from "react";
import { api } from "./api/client";
import KPICard from "./components/KPICard";

export default function App() {
  const [data, setData] = useState<any[]>([]);
  const [kpi, setKpi] = useState(0);

  useEffect(() => {
    api.get("/measures").then(res => {
      setData(res.data);

      let total = 0;
      let count = 0;

      res.data.forEach((m: any) => {
        m.metrics.forEach((x: any) => {
          total += x.factValue / x.targetValue;
          count++;
        });
      });

      setKpi(Math.round((total / count) * 100));
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <KPICard title="Overall KPI" value={kpi} />
    </div>
  );
}