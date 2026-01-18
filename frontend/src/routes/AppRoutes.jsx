import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import React from 'react'
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Home from "../pages/Home";
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../components/admin/AdminDashboard";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
    const { isAdminLoggedIn } = useContext(AppContext);
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
            path="/admin/dashboard"
            element={isAdminLoggedIn ? <AdminDashboard /> : <Navigate to="/admin/login" />}
        />
        <Route path="*" element={<NotFound />} />
    </Routes>
    
  )
}

export default AppRoutes