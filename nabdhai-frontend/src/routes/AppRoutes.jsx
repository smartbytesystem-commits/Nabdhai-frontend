// import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Home from "../pages/Home";
import SymptomChecker from "../pages/SymptomChecker";
import TriageResult from "../pages/TriageResult";
import Auth from "../pages/Auth";
import Doctors from "../pages/Doctors";
import BookAppointment from "../pages/BookAppointment";
import PatientDashboard from "../pages/PatientDashboard";
import DoctorDashboard from "../pages/DoctorDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import Profile from "../pages/Profile";
import { Navigate, Route, Routes } from "react-router-dom";

export default function AppRoutes() {
  return (
    <Routes>
      {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
      <Route element={<MainLayout />}>
        <Route path="*" element={<Navigate to="/" replace />} />
        {/* عامة */}
        <Route path="/" element={<Home />} />
        <Route path="/symptom-checker" element={<SymptomChecker />} />
        <Route path="/triage-result" element={<TriageResult />} />
        <Route path="/auth" element={<Auth />} />

        {/* للمريض فقط */}
        <Route element={<ProtectedRoute allowedRoles={["Patient"]} />}>
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
        </Route>

        {/* للمريض والأدمن */}
        <Route element={<ProtectedRoute allowedRoles={["Patient", "Admin"]} />}>
          <Route path="/doctors" element={<Doctors />} />
        </Route>

        {/* للطبيب فقط */}
        <Route element={<ProtectedRoute allowedRoles={["Doctor"]} />}>
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        </Route>

        {/* للأدمن فقط */}
        <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

        {/* لأي مستخدم مسجل */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}
