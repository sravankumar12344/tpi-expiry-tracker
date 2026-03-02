import { useEffect, useState } from "react";
import api from "../api/client";

export default function ExpiryListPage() {
  const [days, setDays] = useState(7);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async (selectedDays) => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get(`/expiry?days=${selectedDays}`);
      setRecords(res.data.records || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load expiry list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(days);
  }, [days]);

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <label className="text-sm text-slate-700" htmlFor="days">
          Show records expiring within
        </label>
        <select
          id="days"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="border border-slate-300 rounded-md px-3 py-1 text-sm"
        >
          <option value={7}>7 days</option>
          <option value={15}>15 days</option>
          <option value={30}>30 days</option>
        </select>
      </div>

      {loading ? (
        <p className="text-slate-600">Loading expiry records...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="py-2">RC No</th>
                <th className="py-2">Description</th>
                <th className="py-2">Location</th>
                <th className="py-2">Test Date</th>
                <th className="py-2">Next Test Date</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record._id} className="border-b border-slate-100">
                  <td className="py-2">{record.rcNo}</td>
                  <td className="py-2">{record.description}</td>
                  <td className="py-2">{record.location}</td>
                  <td className="py-2">{new Date(record.testDate).toLocaleDateString()}</td>
                  <td className="py-2 font-medium text-amber-700">{new Date(record.nextTestDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {!records.length && <p className="text-slate-600 text-sm mt-2">No records found for selected period.</p>}
        </div>
      )}
    </section>
  );
}
