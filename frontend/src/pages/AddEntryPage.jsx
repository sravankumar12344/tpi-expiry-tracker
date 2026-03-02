import { useState } from "react";
import api from "../api/client";

const INITIAL_FORM = {
  description: "",
  rcNo: "",
  testDate: "",
  nextTestDate: "",
  location: ""
};

export default function AddEntryPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.post("/records", form);
      setSuccess("Record added successfully.");
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add record");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-2xl">
      <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">Add Manual Entry</h2>
        <p className="text-sm text-slate-600 mt-1">
          Use the same fields as your Excel row (for example: D-shackle, RC/SR number, dates, location).
        </p>

        <form onSubmit={onSubmit} className="mt-4 grid gap-4">
          <label className="grid gap-1 text-sm text-slate-700">
            Description of Tools and Tackles
            <input
              name="description"
              value={form.description}
              onChange={onChange}
              placeholder="Example: D-shackle 10T"
              className="border border-slate-300 rounded-md px-3 py-2"
              required
            />
          </label>

          <label className="grid gap-1 text-sm text-slate-700">
            RC No / SR No
            <input
              name="rcNo"
              value={form.rcNo}
              onChange={onChange}
              placeholder="Example: RC-102 / SR-09"
              className="border border-slate-300 rounded-md px-3 py-2"
              required
            />
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="grid gap-1 text-sm text-slate-700">
              Test Date
              <input
                type="date"
                name="testDate"
                value={form.testDate}
                onChange={onChange}
                className="border border-slate-300 rounded-md px-3 py-2"
                required
              />
            </label>

            <label className="grid gap-1 text-sm text-slate-700">
              Next Test Date (Expiry)
              <input
                type="date"
                name="nextTestDate"
                value={form.nextTestDate}
                onChange={onChange}
                className="border border-slate-300 rounded-md px-3 py-2"
                required
              />
            </label>
          </div>

          <label className="grid gap-1 text-sm text-slate-700">
            Location
            <input
              name="location"
              value={form.location}
              onChange={onChange}
              placeholder="Example: Yard A / Site B"
              className="border border-slate-300 rounded-md px-3 py-2"
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-fit px-4 py-2 rounded-md bg-brand-500 text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Add Entry"}
          </button>
        </form>

        {error && <p className="text-red-600 mt-4 text-sm">{error}</p>}
        {success && <p className="text-emerald-700 mt-4 text-sm">{success}</p>}
      </div>
    </section>
  );
}
