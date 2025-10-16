
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import DashboardHome from "./pages/DashboardHome";
import PatientRecords from "./pages/PatientRecords";
import MedicalConsultations from "./pages/MedicalConsultations";
import ImmunizationRecords from "./pages/ImmunizationRecords";
import HealthServices from "./pages/HealthServices";
import Appointments from "./pages/Appointments";
import SMSNotifications from "./pages/SMSNotifications";
import Reports from "./pages/Reports";
import UserManagement from "./pages/UserManagement";

function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Header />
        <div>{children}</div>
      </div>
    </div>
  );
}


function AdminRoute({ children }) {
  const loggedInUser = localStorage.getItem("loggedInUser");
  if (loggedInUser !== "admin") {
    alert("Access denied! Admin only.");
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Login page */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard pages */}
        <Route
          path="/dashboard"
          element={
            <DashboardLayout>
              <DashboardHome />
            </DashboardLayout>
          }
        />
        <Route
          path="/patients"
          element={
            <DashboardLayout>
              <PatientRecords />
            </DashboardLayout>
          }
        />
        <Route
          path="/consultations"
          element={
            <DashboardLayout>
              <MedicalConsultations />
            </DashboardLayout>
          }
        />
        <Route
          path="/immunizations"
          element={
            <DashboardLayout>
              <ImmunizationRecords />
            </DashboardLayout>
          }
        />
        <Route
          path="/services"
          element={
            <DashboardLayout>
              <HealthServices />
            </DashboardLayout>
          }
        />
        <Route
          path="/appointments"
          element={
            <DashboardLayout>
              <Appointments />
            </DashboardLayout>
          }
        />
        <Route
          path="/sms"
          element={
            <DashboardLayout>
              <SMSNotifications />
            </DashboardLayout>
          }
        />
        <Route
          path="/reports"
          element={
            <DashboardLayout>
              <Reports />
            </DashboardLayout>
          }
        />

        {/* ✅ Admin Only Page */}
        <Route
          path="/users"
          element={
            <DashboardLayout>
              <AdminRoute>
                <UserManagement />
              </AdminRoute>
            </DashboardLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
