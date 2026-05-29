import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="w-56 min-h-screen text-white p-4 bg-gradient-to-b from-red-600 to-blue-700">
      <Link to="/dashboard" className="block mb-3">Dashboard</Link>

      {user.role !== "user" && (
        <Link to="/employees" className="block mb-3">Employees</Link>
      )}

      {user.role === "admin" && (
        <Link to="/create-user" className="block mb-3">Create User</Link>
      )}

      {user.role !== "user" && (
        <Link to="/electricity" className="block mb-3">Electricity</Link>
      )}

      {user.role === "admin" && (
        <Link to="/deductions" className="block mb-3">Deductions</Link>
      )}

      {user.role === "user" && (
        <Link to="/my-history" className="block mb-3">My History</Link>
      )}
    </div>
  );
};

export default Sidebar;