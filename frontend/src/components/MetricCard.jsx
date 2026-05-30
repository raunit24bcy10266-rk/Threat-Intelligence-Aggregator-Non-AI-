export default function MetricCard({ title, count }) {
  return (
    <div className="bg-slate-800 rounded-xl p-5">
      <h3 className="text-gray-400">{title}</h3>
      <p className="text-cyan-400 text-3xl mt-2 font-bold">
        {count}
      </p>
    </div>
  );
}