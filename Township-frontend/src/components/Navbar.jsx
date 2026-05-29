import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = now.toLocaleDateString([], {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex justify-between items-center bg-white shadow p-4">
      <div className="flex items-center gap-3">
        <img src={logo} className="w-10" />
        <span className="capitalize font-semibold">{user.role}</span>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 leading-tight">
          <p className="text-sm font-semibold text-slate-800">{formattedTime}</p>
          <p className="text-xs text-slate-500">{formattedDate}</p>
        </div>
      </div>
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
