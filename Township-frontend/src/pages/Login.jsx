import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const getDashboardRoute = (role) => {
  const normalizedRole = typeof role === "string" ? role.toLowerCase() : "user";

  if (normalizedRole === "admin") {
    return "/dashboard";
  }

  if (normalizedRole === "supervisor") {
    return "/dashboard";
  }

  return "/dashboard";
};

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (error) {
      setError("");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await api.post("/auth/login", form);
      const authUser = await login(data);
      const destination = getDashboardRoute(authUser?.role || data?.role);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-red-50 p-4">
      <div className="w-full max-w-md">
        <div className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-2xl">
          <div className="h-32 bg-linear-to-r from-blue-600 via-red-600 to-blue-600" />

          <div className="relative px-6 py-8 md:px-8">
            <div className="-mt-20 mb-6 text-center">
              <Link to="/" className="inline-flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-linear-to-br from-blue-600 to-red-600 shadow-lg hover:scale-110 transition-transform">
                <span className="text-white font-bold text-4xl">T</span>
              </Link>
            </div>

            <p className="mb-2 text-center text-sm italic text-blue-600">
              Evolution is Constant
            </p>
            <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
              Welcome Back
            </h1>
            <p className="mb-8 text-center text-sm text-gray-600">
              Sign in with your registered persona and we will open the correct dashboard.
            </p>

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="rounded-lg border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <FormInput
                label="Email Address"
                name="email"
                type="email"
                icon="@"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-400">
                    L
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border-2 border-gray-300 bg-white py-3 pl-10 pr-16 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 hover:border-blue-300"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-blue-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-red-600 py-3 font-bold text-white shadow-lg transition hover:from-blue-700 hover:to-red-700 hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:from-gray-400 disabled:to-gray-400"
              >
                {loading ? (
                  <>
                    <span className="inline-block animate-spin text-sm">O</span>
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-2 text-gray-600">Need an account?</span>
                </div>
              </div>

              <Link
                to="/register"
                className="block w-full rounded-lg border-2 border-blue-300 py-3 text-center font-semibold text-blue-600 transition hover:border-blue-600 hover:bg-blue-50 hover:scale-105"
              >
                Create Account
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const FormInput = ({ label, icon, ...props }) => (
  <div>
    <label className="mb-2 block text-sm font-semibold text-gray-700">{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-400">
        {icon}
      </div>
      <input
        {...props}
        required
        className="w-full rounded-lg border-2 border-gray-300 bg-white py-3 pl-10 pr-4 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 hover:border-blue-300"
      />
    </div>
  </div>
);

export default Login;

