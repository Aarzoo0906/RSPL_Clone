import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import SearchInput from "../components/SearchInput";
import { exportToExcel } from "../utils/exportExcel";

const Employees = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [activeActionId, setActiveActionId] = useState("");

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
      setError("");
    } catch (error) {
      console.log(error.response?.data);
      setError(error.response?.data?.message || "Failed to load employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Real-time search
  useEffect(() => {
    const delay = setTimeout(async () => {
      try {
        if (!search) {
          fetchEmployees();
          return;
        }

        const res = await api.get(
          `/employees/search?query=${encodeURIComponent(search)}`,
        );

        setEmployees(res.data);
        setError("");
      } catch (error) {
        console.log(error.response?.data);
        setError(error.response?.data?.message || "Failed to search employees");
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [search]);

  const deleteEmployee = async (id) => {
    try {
      setActiveActionId(id);
      setMessage("");
      setError("");
      await api.delete(`/employees/${id}`);
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
      setMessage("Employee deleted successfully");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete employee");
    } finally {
      setActiveActionId("");
    }
  };

  const updateStatus = async (id) => {
    try {
      setActiveActionId(id);
      setMessage("");
      setError("");
      const res = await api.patch(`/employees/${id}/active`);
      const nextStatus =
        res.data?.isActive ?? res.data?.employee?.isActive;

      if (typeof nextStatus === "boolean") {
        setEmployees((prev) =>
          prev.map((emp) =>
            emp._id === id ? { ...emp, isActive: nextStatus } : emp,
          ),
        );
        setMessage(
          `Employee status updated to ${nextStatus ? "Active" : "Inactive"}`,
        );
      } else {
        await fetchEmployees();
        setMessage("Employee status updated successfully");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update employee status");
    } finally {
      setActiveActionId("");
    }
  };

  const handleExport = () => {
    try {
      setMessage("");
      setError("");
      exportToExcel(employees, "Employees_Report");
      setMessage("Employees exported successfully");
    } catch (error) {
      setError("Failed to export employees");
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold">Employees</h1>
        {user.role === "admin" && (
          <button
            onClick={handleExport}
            className="rounded bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
          >
            Export Excel
          </button>
        )}
      </div>

      <SearchInput value={search} onChange={setSearch} />

      {(message || error) && (
        <div
          className={`mt-4 rounded border px-4 py-3 text-sm ${
            error
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-700"
          }`}
        >
          {error || message}
        </div>
      )}

      <div className="overflow-x-auto mt-4">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">RS Code</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Designation</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id}>
                <td className="border p-2">{emp.rsCode}</td>
                <td className="border p-2">{emp.name}</td>
                <td className="border p-2">{emp.department}</td>
                <td className="border p-2">{emp.designation}</td>

                <td className="border p-2">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      emp.isActive ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {emp.isActive ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="border p-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/employees/${emp._id}`}
                      className="rounded border border-blue-200 px-3 py-1 text-sm font-medium text-blue-700 transition hover:bg-blue-50"
                    >
                      View
                    </Link>

                    {user.role === "admin" && (
                      <>
                        <button
                          onClick={() => updateStatus(emp._id)}
                          disabled={activeActionId === emp._id}
                          className={`rounded px-3 py-1 text-sm font-medium text-white transition ${
                            emp.isActive
                              ? "bg-amber-500 hover:bg-amber-600"
                              : "bg-emerald-600 hover:bg-emerald-700"
                          } disabled:opacity-70`}
                        >
                          {activeActionId === emp._id
                            ? "Updating..."
                            : emp.isActive
                              ? "Mark Inactive"
                              : "Mark Active"}
                        </button>

                        <button
                          onClick={() => deleteEmployee(emp._id)}
                          disabled={activeActionId === emp._id}
                          className="rounded bg-red-500 px-3 py-1 text-sm font-medium text-white transition hover:bg-red-600 disabled:opacity-70"
                        >
                          {activeActionId === emp._id ? "Working..." : "Delete"}
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {employees.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No employees found</p>
        )}
      </div>
    </div>
  );
};

export default Employees;
