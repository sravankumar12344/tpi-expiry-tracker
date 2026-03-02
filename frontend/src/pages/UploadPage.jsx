import { useState } from "react";
import api from "../api/client";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select an Excel file");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/upload/excel", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-2xl">
      <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">Upload Inspection Excel</h2>
        <p className="text-sm text-slate-600 mt-1">Upload .xlsx or .xls files with the required columns.</p>

        <form onSubmit={handleUpload} className="mt-4 space-y-4">
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-slate-700 file:mr-3 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-brand-500 file:text-white hover:file:bg-brand-700"
          />

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-md bg-brand-500 text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {loading ? "Uploading..." : "Upload File"}
          </button>
        </form>

        {error && <p className="text-red-600 mt-4 text-sm">{error}</p>}

        {result && (
          <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-md text-sm space-y-1">
            <p className="font-medium text-emerald-800">{result.message}</p>
            <p>Parsed: {result.totals.parsed}</p>
            <p>Inserted: {result.totals.inserted}</p>
            <p>Updated: {result.totals.updated}</p>
            <p>Skipped: {result.totals.skipped}</p>
          </div>
        )}
      </div>
    </section>
  );
}
