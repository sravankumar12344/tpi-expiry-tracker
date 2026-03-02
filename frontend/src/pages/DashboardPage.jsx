import { useEffect, useState } from "react";
import api from "../api/client";
import StatCard from "../components/StatCard";

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/dashboard");
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <p className="text-slate-600">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Records" value={data.stats.totalRecords} />
        <StatCard title="Expiring in 7 Days" value={data.stats.expiringSoon} color="bg-amber-50" />
        <StatCard title="Overdue" value={data.stats.overdue} color="bg-red-50" />
      </div>

      <section className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
        <h2 className="text-base font-semibold text-slate-800 mb-3">Upcoming Inspections</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="py-2">RC No</th>
                <th className="py-2">Description</th>
                <th className="py-2">Location</th>
                <th className="py-2">Next Test Date</th>
              </tr>
            </thead>
            <tbody>
              {data.upcoming.map((item) => (
                <tr key={`${item._id}`} className="border-b border-slate-100">
                  <td className="py-2">{item.rcNo}</td>
                  <td className="py-2">{item.description}</td>
                  <td className="py-2">{item.location}</td>
                  <td className="py-2">{new Date(item.nextTestDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
