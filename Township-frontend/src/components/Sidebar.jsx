import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LayoutDashboard, Users, UserPlus, Zap, Scissors, History } from "lucide-react";

const Sidebar = () => {
  const { user } = useAuth();

  const navItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      show: true,
    },
    {
      path: "/employees",
      label: "Employees",
      icon: Users,
      show: user.role !== "user",
    },
    {
      path: "/create-user",
      label: "Create User",
      icon: UserPlus,
      show: user.role === "admin",
    },
    {
      path: "/electricity",
      label: "Electricity",
      icon: Zap,
      show: user.role !== "user",
    },
    {
      path: "/deductions",
      label: "Deductions",
      icon: Scissors,
      show: user.role === "admin",
    },
    {
      path: "/my-history",
      label: "My History",
      icon: History,
      show: user.role === "user",
    },
  ];

  return (
    <div className="w-64 min-h-screen bg-linear-to-b from-blue-800 via-blue-700 to-red-700 text-white p-6 shadow-xl">
      {/* Logo */}
      <Link to="/dashboard" className="flex items-center gap-3 mb-8 group">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
          <span className="text-blue-700 font-bold text-lg">T</span>
        </div>
        <span className="text-xl font-bold group-hover:text-red-100 transition-colors">Township</span>
      </Link>

      {/* Navigation Items */}
      <nav className="space-y-2">
        {navItems.map((item) => {
          if (!item.show) return null;

          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-white/20 transition-all duration-300 group hover:scale-105"
            >
              <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
