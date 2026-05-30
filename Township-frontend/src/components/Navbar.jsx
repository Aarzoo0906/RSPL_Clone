import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Clock, User } from "lucide-react";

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
    <div className="flex justify-between items-center bg-linear-to-r from-blue-700 via-white to-red-600 shadow-lg p-4 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <Link to="/" className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
          <span className="text-blue-700 font-bold text-lg">T</span>
        </Link>
        <div className="text-white">
          <div className="text-sm font-semibold capitalize flex items-center gap-2">
            <User className="w-4 h-4" />
            {user.role}
          </div>
        </div>
        <div className="rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 px-4 py-2 leading-tight hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
          <p className="text-xs font-semibold text-white flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formattedTime}
          </p>
          <p className="text-xs text-white/80">{formattedDate}</p>
        </div>
      </div>
      <button
        onClick={logout}
        className="bg-white text-blue-700 px-6 py-2 rounded-lg font-semibold hover:bg-red-600 hover:text-white hover:scale-105 transition-all duration-300 shadow-md flex items-center gap-2 group"
      >
        <LogOut className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
        Logout
      </button>
    </div>
  );
};

export default Navbar;
