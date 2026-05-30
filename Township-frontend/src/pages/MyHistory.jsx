import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const MyHistory = () => {
  const { user } = useAuth();
  const [electricity, setElectricity] = useState([]);
  const [deductions, setDeductions] = useState([]);
  const [profile, setProfile] = useState(null);

  const fetchData = useCallback(async () => {
    const [eRes, dRes, pRes] = await Promise.all([
      api.get("/electricity/my"),
      api.get("/deductions/my"),
      api.get("/employees/me"),
    ]);

    setElectricity(eRes.data);
    setDeductions(dRes.data);
    setProfile(pRes.data);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchData();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [fetchData]);

  if (!user || user.role !== "user") {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="space-y-6">

      {/* PROFILE CARD */}
      {profile && (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">My Profile</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <Info label="RS Code" value={profile.rsCode} />
            <Info label="Name" value={profile.name} />
            <Info label="Department" value={profile.department} />
            <Info label="Designation" value={profile.designation} />
            <Info label="Accommodation" value={profile.accommodationType} />
            <Info label="Room" value={`${profile.building} / ${profile.room}`} />
          </div>
        </div>
      )}

      {/* ELECTRICITY */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">My Electricity Usage</h2>

        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Month</th>
              <th>Units</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {electricity.map((e) => (
              <tr key={e._id} className="border-t">
                <td className="p-2">{e.month}</td>
                <td>{e.totalUnits}</td>
                <td>Rs. {e.electricityAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DEDUCTIONS */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">My Deductions</h2>

        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Month</th>
              <th>Rent</th>
              <th>Electricity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {deductions.map((d) => (
              <tr key={d._id} className="border-t">
                <td className="p-2">{d.month}</td>
                <td>Rs. {d.rent}</td>
                <td>Rs. {d.electricity}</td>
                <td className="font-semibold">
                  Rs. {d.totalDeduction}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

const Info = ({ label, value }) => (
  <div>
    <p className="text-gray-500">{label}</p>
    <p className="font-semibold">{value || "-"}</p>
  </div>
);

export default MyHistory;
