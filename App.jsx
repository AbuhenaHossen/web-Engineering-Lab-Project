import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import DoctorList from "./pages/DoctorList";
import DoctorProfile from "./pages/DoctorProfile";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientProfile from "./pages/PatientProfile";
import DoctorPatientProfile from "./pages/DoctorPatientProfile";
import HelpDesk from "./pages/HelpDesk";
import AdminDashboard from "./pages/AdminDashboard";
import TestPage from "./pages/TestPage";

export default function App() {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Patient Pages */}
      <Route path="/home" element={user && user.role === "patient" ? <HomePage /> : <Navigate to="/" />} />
      <Route path="/my-profile" element={user && user.role === "patient" ? <PatientProfile /> : <Navigate to="/" />} />
      <Route path="/helpdesk" element={user && user.role === "patient" ? <HelpDesk /> : <Navigate to="/" />} />
      <Route path="/doctors/:type" element={user && user.role === "patient" ? <DoctorList /> : <Navigate to="/" />} />
      <Route path="/doctor/:id" element={user && user.role === "patient" ? <DoctorProfile /> : <Navigate to="/" />} />
      <Route path="/tests" element={user && user.role === "patient" ? <TestPage /> : <Navigate to="/" />} />

      {/* Doctor Pages */}
      <Route path="/dashboard" element={user && user.role === "doctor" ? <DoctorDashboard /> : <Navigate to="/" />} />
      <Route path="/doctor/:id" element={user && user.role === "doctor" ? <DoctorProfile /> : <Navigate to="/" />} />
      <Route path="/doctor/patient/:patientId" element={user && user.role === "doctor" ? <DoctorPatientProfile /> : <Navigate to="/" />} />

      {/* Admin Pages */}
      <Route path="/admin" element={user && user.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
