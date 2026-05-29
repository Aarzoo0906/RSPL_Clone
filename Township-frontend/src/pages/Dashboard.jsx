import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (user.role === "admin") {
          const res = await api.get("/dashboard/admin");
          setStats(res.data);
        } 
        else if (user.role === "supervisor") {
          const res = await api.get("/dashboard/supervisor");
          setStats(res.data);
        } 
        else {
          const res = await api.get("/dashboard/user");
          setStats(res.data);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchStats();
  }, [user.role]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      {/* ADMIN */}
      {user.role === "admin" && (
        <>
          <StatCard title="Total Employees" value={stats.totalEmployees} />
          <StatCard title="Active Employees" value={stats.activeEmployees} />
          <StatCard title="Total Deductions" value={`₹ ${stats.totalDeductions}`} />
          <StatCard title="Electricity Usage" value={stats.totalUnits} />
        </>
      )}

      {/* SUPERVISOR */}
      {user.role === "supervisor" && (
        <>
          <StatCard title="Employees" value={stats.totalEmployees} />
          <StatCard title="Electricity Records" value={stats.totalElectricity} />
        </>
      )}

      {/* USER */}
      {user.role === "user" && (
        <>
          <StatCard title="My Deductions" value={`₹ ${stats.myDeductions}`} />
          <StatCard title="My Electricity" value={stats.myElectricity} />
        </>
      )}
    </div>
  );
};

export default Dashboard;