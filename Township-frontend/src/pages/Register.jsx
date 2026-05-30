import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";

const PERSONAS = [
  {
    value: "admin",
    title: "Admin",
    description: "Full access to users, deductions, electricity, and employee controls.",
  },
  {
    value: "supervisor",
    title: "Supervisor",
    description: "Operational access for employees and utility records.",
  },
  {
    value: "user",
    title: "User",
    description: "Personal dashboard with your own activity and history.",
  },
];

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleRoleSelect = (role) => {
    setForm((prev) => ({ ...prev, role }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Name is required";
    } else if (form.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address";
    }

    if (!form.password) {
      nextErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    } else if (!/[A-Z]/.test(form.password)) {
      nextErrors.password = "Password must contain at least one uppercase letter";
    } else if (!/[0-9]/.test(form.password)) {
      nextErrors.password = "Password must contain at least one number";
    }

    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match";
    }

    return nextErrors;
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);

    try {
      const submitData = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      };
      await api.post("/auth/register", submitData);
      showToast("Registration successful! Redirecting to login...", "success");
      setTimeout(() => navigate("/login", { replace: true }), 1500);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Registration failed. Please try again.";
      showToast(errorMessage, "error");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-red-50 p-4">
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 rounded-xl border-l-4 px-6 py-4 shadow-2xl ${
            toast.type === "success"
              ? "border-blue-500 bg-blue-50 text-blue-800"
              : "border-red-500 bg-red-50 text-red-800"
          }`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold">
            {toast.type === "success" ? "OK" : "!"}
          </span>
          <p className="font-medium">{toast.message}</p>
        </div>
      )}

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
              Create Account
            </h1>
            <p className="mb-8 text-center text-sm text-gray-600">
              Choose a persona now. That role will control which dashboard opens after login.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <p className="mb-3 text-sm font-semibold text-gray-700">Select Persona</p>
                <div className="grid gap-3">
                  {PERSONAS.map((persona) => {
                    const isActive = form.role === persona.value;

                    return (
                      <button
                        key={persona.value}
                        type="button"
                        onClick={() => handleRoleSelect(persona.value)}
                        className={`rounded-xl border p-4 text-left transition hover:scale-105 ${
                          isActive
                            ? "border-blue-500 bg-blue-50 shadow-md"
                            : "border-gray-200 bg-gray-50 hover:border-blue-300"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="font-semibold text-gray-900">{persona.title}</p>
                            <p className="mt-1 text-xs text-gray-600">{persona.description}</p>
                          </div>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border text-xs font-bold ${
                              isActive
                                ? "border-blue-500 bg-blue-500 text-white"
                                : "border-gray-300 text-gray-400"
                            }`}
                          >
                            {isActive ? "✓" : ""}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <FormInput
                label="Full Name"
                name="name"
                type="text"
                icon="U"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
              />

              <FormInput
                label="Email Address"
                name="email"
                type="email"
                icon="@"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />

              <PasswordInput
                label="Password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                show={showPassword}
                setShow={setShowPassword}
                error={errors.password}
              />

              <PasswordInput
                label="Confirm Password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                show={showConfirmPassword}
                setShow={setShowConfirmPassword}
                error={errors.confirmPassword}
              />

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <p className="mb-3 text-xs font-semibold text-gray-700">
                  Password Requirements:
                </p>
                <ul className="space-y-2 text-xs text-gray-600">
                  <li className="flex items-center gap-2">
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${
                        form.password.length >= 6 ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    />
                    At least 6 characters
                  </li>
                  <li className="flex items-center gap-2">
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${
                        /[A-Z]/.test(form.password) ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    />
                    One uppercase letter
                  </li>
                  <li className="flex items-center gap-2">
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${
                        /[0-9]/.test(form.password) ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    />
                    One number
                  </li>
                </ul>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-red-600 py-3 font-bold text-white shadow-lg transition hover:from-blue-700 hover:to-red-700 hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:from-gray-400 disabled:to-gray-400"
              >
                {loading ? (
                  <>
                    <span className="inline-block animate-spin text-sm">O</span>
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-2 text-gray-600">Already have an account?</span>
                </div>
              </div>

              <Link
                to="/login"
                className="block w-full rounded-lg border-2 border-blue-300 py-3 text-center font-semibold text-blue-600 transition hover:border-blue-600 hover:bg-blue-50 hover:scale-105"
              >
                Sign In Instead
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const FormInput = ({ label, icon, error, ...props }) => (
  <div>
    <label className="mb-2 block text-sm font-semibold text-gray-700">{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-400">
        {icon}
      </div>
      <input
        {...props}
        required
        className={`w-full rounded-lg border-2 bg-white py-3 pl-10 pr-4 text-gray-900 outline-none transition hover:border-blue-300 ${
          error
            ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
            : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        }`}
      />
    </div>
    {error && <p className="mt-2 text-sm text-red-600">! {error}</p>}
  </div>
);

const PasswordInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  show,
  setShow,
  error,
}) => (
  <div>
    <label className="mb-2 block text-sm font-semibold text-gray-700">{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-400">
        L
      </div>
      <input
        type={show ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-lg border-2 bg-white py-3 pl-10 pr-16 text-gray-900 outline-none transition hover:border-blue-300 ${
          error
            ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
            : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        }`}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-600 hover:text-blue-700"
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
    {error && <p className="mt-2 text-sm text-red-600">! {error}</p>}
  </div>
);

export default Register;

