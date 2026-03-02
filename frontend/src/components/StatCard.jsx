export default function StatCard({ title, value, color = "bg-white" }) {
  return (
    <div className={`${color} rounded-lg shadow-sm border border-slate-200 p-4`}>
      <p className="text-sm text-slate-600">{title}</p>
      <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
    </div>
  );
}
