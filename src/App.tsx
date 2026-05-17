import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";

// Lazy pages
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import InputFee from "./pages/InputFee";
import Recap from "./pages/Recap";
import MasterTariff from "./pages/MasterTariff";
import Doctors from "./pages/Doctors";
import AuditLog from "./pages/AuditLog";
import Simulation from "./pages/Simulation";
import Settings from "./pages/Settings";
import Layout from "./components/layout/Layout";

const ProtectedRoute = ({ children, roles }: { children: React.ReactNode, roles?: string[] }) => {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && user && !roles.includes(user.role)) return <Navigate to="/" replace />;
  
  return <>{children}</>;
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="input-fee" element={<InputFee />} />
          <Route path="recap" element={<Recap />} />
          <Route path="tariffs" element={<MasterTariff />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="audit-log" element={<AuditLog />} />
          <Route path="simulation" element={<Simulation />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}
