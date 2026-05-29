import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Electricity = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [monthFilter, setMonthFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [latestRecord, setLatestRecord] = useState(null);
  const [form, setForm] = useState({
    query: "",
    unitsUsed: "",
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await api.get("/electricity");
      setRecords(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch electricity records");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        rsCode: form.query.trim(),
        rsid: form.query.trim(),
        rsId: form.query.trim(),
        name: form.query.trim(),
        employeeName: form.query.trim(),
        unitsUsed: form.unitsUsed,
        units: form.unitsUsed,
        uits: form.unitsUsed,
      };

      const { data } = await api.post("/electricity", payload);

      setRecords((prev) => [data, ...prev]);
      setLatestRecord(data);
      setForm({
        query: "",
        unitsUsed: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to calculate electricity");
    } finally {
      setLoading(false);
    }
  };

  const filteredRecords = useMemo(() => {
    if (!monthFilter) {
      return records;
    }

    return records.filter((record) => record.month === monthFilter);
  }, [monthFilter, records]);

  if (!user || !["admin", "supervisor"].includes(user.role)) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Electricity Calculation</h1>
        <p className="text-gray-600">
          Enter RS Code or employee name and units used. The bill is calculated
          automatically from the employee&apos;s designation allowance.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4 rounded-lg shadow"
      >
        <input
          type="text"
          name="query"
          value={form.query}
          onChange={handleChange}
          placeholder="RS Code or Name e.g. RS1001"
          className="border p-3 rounded"
          required
        />

        <input
          type="number"
          min="0"
          step="0.01"
          name="unitsUsed"
          value={form.unitsUsed}
          onChange={handleChange}
          placeholder="Units Used"
          className="border p-3 rounded"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white rounded px-4 py-3 disabled:opacity-70"
        >
          {loading ? "Calculating..." : "Calculate Bill"}
        </button>
      </form>

      {error && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {latestRecord && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-green-800">Latest Calculation</p>
              <h2 className="text-xl font-bold text-slate-900">
                {latestRecord.employeeName || latestRecord.employeeId?.name || "Employee"}
              </h2>
              <p className="text-sm text-slate-600">
                {latestRecord.rsCode || latestRecord.employeeId?.rsCode} •{" "}
                {latestRecord.designation || latestRecord.employeeId?.designation || "N/A"}
              </p>
            </div>
            <div className="rounded-lg bg-white px-4 py-3 text-right shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Bill Amount
              </p>
              <p className="text-2xl font-bold text-green-700">
                ₹ {latestRecord.electricityAmount}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            <SummaryCard label="Month" value={latestRecord.month} />
            <SummaryCard label="Units Used" value={latestRecord.totalUnits} />
            <SummaryCard label="Free Units" value={latestRecord.freeUnits ?? 0} />
            <SummaryCard
              label="Chargeable Units"
              value={latestRecord.chargeableUnits ?? 0}
            />
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <label className="font-medium">Filter by Month</label>
        <input
          type="month"
          value={monthFilter}
          onChange={(e) => setMonthFilter(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">RS Code</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Designation</th>
              <th className="p-3 text-left">Month</th>
              <th className="p-3 text-left">Units Used</th>
              <th className="p-3 text-left">Free Units</th>
              <th className="p-3 text-left">Chargeable Units</th>
              <th className="p-3 text-left">Bill Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record) => (
                <tr key={record._id} className="border-t">
                  <td className="p-3 font-medium">{record.rsCode || record.employeeId?.rsCode}</td>
                  <td className="p-3">{record.employeeName || record.employeeId?.name || "N/A"}</td>
                  <td className="p-3">{record.designation || record.employeeId?.designation || "N/A"}</td>
                  <td className="p-3">{record.month}</td>
                  <td className="p-3">{record.totalUnits}</td>
                  <td className="p-3">{record.freeUnits ?? 0}</td>
                  <td className="p-3">{record.chargeableUnits ?? 0}</td>
                  <td className="p-3 font-semibold">₹ {record.electricityAmount}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="p-6 text-center text-gray-500">
                  No electricity records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SummaryCard = ({ label, value }) => (
  <div className="rounded-lg bg-white p-4 shadow-sm">
    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
    <p className="mt-1 text-lg font-bold text-slate-900">{value}</p>
  </div>
);

export default Electricity;
