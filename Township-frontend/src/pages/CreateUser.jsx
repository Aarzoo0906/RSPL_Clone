import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const CreateUser = () => {
  const { user } = useAuth();

  // Admin-only guard
  if (!user || user.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "user",

    rsCode: "",
    name: "",
    department: "",
    designation: "",
    contactNo: "",
    accommodationType: "",
    building: "",
    floor: "",
    roomNo: "",
    section: "",
    assets: "",
    checkInDate: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setErrorMessage("");

      const formattedData = {
        ...form,
        assets: form.assets
          ? form.assets.split(",").map((item) => item.trim())
          : [],
        amenities: [], // optional safe field
        checkOutDate: null, // optional safe field
      };

      console.log("Sending Data:", formattedData);

      await api.post("/auth/create-user", formattedData);

      setMessage("User created successfully");

      setForm({
        email: "",
        password: "",
        role: "user",
        rsCode: "",
        name: "",
        department: "",
        designation: "",
        contactNo: "",
        accommodationType: "",
        building: "",
        floor: "",
        roomNo: "",
        section: "",
        assets: "",
        checkInDate: "",
      });
    } catch (error) {
      console.log(error.response?.data);
      setErrorMessage(error.response?.data?.message || "Error creating user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Create User</h2>

      {(message || errorMessage) && (
        <div
          className={`mb-4 rounded border px-4 py-3 text-sm ${
            errorMessage
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-700"
          }`}
        >
          {errorMessage || message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        {/* Login Info */}
        <Input
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />

        <Select
          label="Role"
          name="role"
          value={form.role}
          onChange={handleChange}
          options={["admin", "supervisor", "user"]}
        />

        {/* Employee Info */}
        <Input
          label="RS Code"
          name="rsCode"
          value={form.rsCode}
          onChange={handleChange}
        />
        <Input
          label="Employee Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <Input
          label="Department"
          name="department"
          value={form.department}
          onChange={handleChange}
        />
        <Input
          label="Designation"
          name="designation"
          value={form.designation}
          onChange={handleChange}
        />
        <Input
          label="Contact No"
          name="contactNo"
          value={form.contactNo}
          onChange={handleChange}
        />

        <Select
          label="Accommodation Type"
          name="accommodationType"
          value={form.accommodationType}
          onChange={handleChange}
          options={["", "Bachelor", "Family"]}
        />

        <Input
          label="Building"
          name="building"
          value={form.building}
          onChange={handleChange}
        />
        <Input
          label="Floor"
          name="floor"
          value={form.floor}
          onChange={handleChange}
        />
        <Input
          label="Room No"
          name="roomNo"
          value={form.roomNo}
          onChange={handleChange}
        />
        <Input
          label="Section"
          name="section"
          value={form.section}
          onChange={handleChange}
        />

        {/* Assets / Amenities */}
        <div className="col-span-2">
          <label className="block text-sm font-semibold">
            Assets / Amenities (comma separated)
          </label>
          <textarea
            name="assets"
            value={form.assets}
            onChange={handleChange}
            placeholder="Bed, Table, Chair, AC"
            className="w-full border p-2 rounded mt-1"
            rows={3}
          />
        </div>

        <Input
          label="Check-in Date"
          type="date"
          name="checkInDate"
          value={form.checkInDate}
          onChange={handleChange}
        />

        <div className="col-span-2">
          <button
            disabled={loading}
            className="bg-gradient-to-r from-red-600 to-blue-600 text-white px-6 py-2 rounded w-full"
          >
            {loading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
    </div>
  );
};

/* =======================
   Reusable Components
   ======================= */

const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-semibold">{label}</label>
    <input {...props} required className="w-full border p-2 rounded mt-1" />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div>
    <label className="block text-sm font-semibold">{label}</label>
    <select {...props} required className="w-full border p-2 rounded mt-1">
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

export default CreateUser;
