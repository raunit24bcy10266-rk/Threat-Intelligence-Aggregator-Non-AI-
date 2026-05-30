import MetricCard from "../components/MetricCard";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-white text-3xl mb-6">
        Threat Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-5">
        <MetricCard title="Total IOCs" count="12450" />
        <MetricCard title="Malicious IPs" count="5890" />
        <MetricCard title="Domains" count="2210" />
        <MetricCard title="URLs" count="3150" />
        <MetricCard title="Hashes" count="1440" />
        <MetricCard title="High Severity" count="734" />
      </div>
    </div>
  );
}