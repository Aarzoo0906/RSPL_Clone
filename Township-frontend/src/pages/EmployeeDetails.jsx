import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const EmployeeDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    api.get(`/employees/${id}`).then((res) => {
      // User can only see own profile
      if (user.role === "user" && res.data.userId !== user.id) {
        return;
      }
      setEmployee(res.data);
    });
  }, [id, user.id, user.role]);

  if (!employee) return <p>Loading...</p>;

  return (
    <div className="bg-white rounded shadow p-6 max-w-2xl">
      <h2 className="text-xl font-bold mb-4">Employee Details</h2>

      <Detail label="RS Code" value={employee.rsCode} />
      <Detail label="Name" value={employee.name} />
      <Detail label="Department" value={employee.department} />
      <Detail label="Designation" value={employee.designation} />
      <Detail label="Contact" value={employee.contactNo} />
      <Detail label="Accommodation" value={employee.accommodationType} />
      <Detail label="Building" value={employee.building} />
      <Detail label="Room" value={employee.roomNo} />
      <Detail label="Check-in Date" value={employee.checkInDate} />
    </div>
  );
};

const Detail = ({ label, value }) => (
  <p className="mb-2">
    <strong>{label}:</strong> {value || "-"}
  </p>
);

export default EmployeeDetails;
