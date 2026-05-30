import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import EmployeeDetails from "./pages/EmployeeDetails";
import CreateUser from "./pages/CreateUser";
import Electricity from "./pages/Electricity";
import Deductions from "./pages/Deductions";
import MyHistory from "./pages/MyHistory";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public - Landing Page */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />


          {/* Protected */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />

              {/* Employees */}
              <Route
                path="/employees"
                element={
                  <RoleRoute roles={["admin", "supervisor"]}>
                    <Employees />
                  </RoleRoute>
                }
              />
              <Route path="/employees/:id" element={<EmployeeDetails />} />

              {/* Admin Only */}
              <Route
                path="/create-user"
                element={
                  <RoleRoute roles={["admin"]}>
                    <CreateUser />
                  </RoleRoute>
                }
              />

              {/* Admin + Supervisor */}
              <Route
                path="/electricity"
                element={
                  <RoleRoute roles={["admin", "supervisor"]}>
                    <Electricity />
                  </RoleRoute>
                }
              />
              <Route
                path="/deductions"
                element={
                  <RoleRoute roles={["admin", "supervisor"]}>
                    <Deductions />
                  </RoleRoute>
                }
              />

              {/* User Only */}
              <Route
                path="/my-history"
                element={
                  <RoleRoute roles={["user"]}>
                    <MyHistory />
                  </RoleRoute>
                }
              />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
