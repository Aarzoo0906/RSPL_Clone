import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const Deductions = () => {
  const { user } = useAuth();
  const [deductions, setDeductions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [latestDeduction, setLatestDeduction] = useState(null);
  const [monthFilter, setMonthFilter] = useState("");
  const [form, setForm] = useState({
    rsCode: "",
    month: "",
  });

  useEffect(() => {
    fetchDeductions();
  }, []);

  const fetchDeductions = async () => {
    try {
      setLoading(true);
      const res = await api.get("/deductions");
      setDeductions(res.data);
      return res.data;
    } catch (fetchError) {
      setError(fetchError.response?.data?.message || "Failed to load deductions");
      return [];
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleGenerate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await api.post("/deductions/generate", {
        rsCode: form.rsCode.trim().toUpperCase(),
        month: form.month,
      });

      const updatedDeductions = await fetchDeductions();

      const created = updatedDeductions.find(
        (item) =>
          item.employeeId?.rsCode === form.rsCode.trim().toUpperCase() &&
          item.month === form.month,
      );

      setLatestDeduction(created || null);
      setForm({
        rsCode: "",
        month: "",
      });
    } catch (generateError) {
      setError(generateError.response?.data?.message || "Failed to generate deduction");
    } finally {
      setLoading(false);
    }
  };

  const filteredDeductions = useMemo(() => {
    if (!monthFilter) {
      return deductions;
    }

    return deductions.filter((item) => item.month === monthFilter);
  }, [deductions, monthFilter]);

  if (!user || !["admin", "supervisor"].includes(user.role)) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Deductions</h1>
        <p className="text-gray-600">
          Generate and review monthly deductions from rent plus electricity charges.
        </p>
      </div>

      {user.role === "admin" && (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">Generate Deduction</h2>

          <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="RS Code"
              name="rsCode"
              value={form.rsCode}
              onChange={handleChange}
              placeholder="Enter RS Code"
            />

            <Input
              label="Month"
              type="month"
              name="month"
              value={form.month}
              onChange={handleChange}
            />

            <div className="flex items-end">
              <button
                disabled={loading}
                className="bg-gradient-to-r from-red-600 to-blue-600 text-white px-6 py-2 rounded w-full disabled:opacity-70"
              >
                {loading ? "Generating..." : "Generate"}
              </button>
            </div>
          </form>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {latestDeduction && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-blue-800">Latest Deduction</p>
              <h2 className="text-xl font-bold text-slate-900">
                {latestDeduction.employeeId?.name || "Employee"}
              </h2>
              <p className="text-sm text-slate-600">
                {latestDeduction.employeeId?.rsCode || "N/A"} • {latestDeduction.month}
              </p>
            </div>
            <div className="rounded-lg bg-white px-4 py-3 text-right shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Total Deduction
              </p>
              <p className="text-2xl font-bold text-blue-700">
                ₹ {latestDeduction.totalDeduction}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
            <InfoCard label="Rent" value={`₹ ${latestDeduction.rent}`} />
            <InfoCard label="Electricity" value={`₹ ${latestDeduction.electricity}`} />
            <InfoCard label="Month" value={latestDeduction.month} />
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
              <th className="p-3 text-left">Month</th>
              <th className="p-3 text-left">Rent</th>
              <th className="p-3 text-left">Electricity</th>
              <th className="p-3 text-left">Total Deduction</th>
            </tr>
          </thead>
          <tbody>
            {filteredDeductions.length > 0 ? (
              filteredDeductions.map((item) => (
                <tr key={item._id} className="border-t">
                  <td className="p-3 font-medium">{item.employeeId?.rsCode || "N/A"}</td>
                  <td className="p-3">{item.employeeId?.name || "N/A"}</td>
                  <td className="p-3">{item.month}</td>
                  <td className="p-3">₹ {item.rent}</td>
                  <td className="p-3">₹ {item.electricity}</td>
                  <td className="p-3 font-semibold">₹ {item.totalDeduction}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No deductions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div>
    <label className="text-sm font-semibold">{label}</label>
    <input {...props} required className="border p-2 rounded w-full mt-1" />
  </div>
);

const InfoCard = ({ label, value }) => (
  <div className="rounded-lg bg-white p-4 shadow-sm">
    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
    <p className="mt-1 text-lg font-bold text-slate-900">{value}</p>
  </div>
);

export default Deductions;
