import { useEffect, useState } from "react";
import API from "../api";

import MetricCard from "../components/MetricCard";

export default function Dashboard() {

  const [stats, setStats] = useState(null);

  useEffect(() => {

    API.get("/stats")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => {
        console.error(error);
      });

  }, []);

  if (!stats) {
    return (
      <div className="text-white text-xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div>

      <h1 className="text-white text-3xl mb-6">
        Threat Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-5">

        <MetricCard
          title="Total IOCs"
          count={stats.total_indicators}
        />

        <MetricCard
          title="Malicious IPs"
          count={stats.ips}
        />

        <MetricCard
          title="Domains"
          count={stats.domains}
        />

        <MetricCard
          title="URLs"
          count={stats.urls}
        />

        <MetricCard
          title="Hashes"
          count={stats.hashes}
        />

        <MetricCard
          title="High Severity"
          count={stats.high_severity}
        />

      </div>

    </div>
  );
}