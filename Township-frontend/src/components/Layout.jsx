import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = () => {
  const navigate = useNavigate();

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="min-h-screen p-6 bg-linear-to-br from-white via-blue-50/50 to-red-50/40">
          <button
            onClick={() => navigate(-1)}
            className="mb-4 rounded border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm transition hover:bg-blue-50 hover:border-red-300"
          >
            Back
          </button>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
