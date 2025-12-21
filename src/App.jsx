import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/Layout/MainLayout";
import Login from "./pages/Login";
import Asosiy from "./pages/Asosiy";
import Menagerlar from "./pages/Menagerlar";
import Adminlar from "./pages/Adminlar";
import Ustozlar from "./pages/Ustozlar";
import Studentlar from "./pages/Studentlar";
import Guruhlar from "./pages/Guruhlar";
import Kurslar from "./pages/Kurslar";
import Payment from "./pages/Payment";
import Sozlamalar from "./pages/Sozlamalar";
import Profile from "./pages/Profile";
import Chiqish from "./pages/Chiqish";

const App = () => {
  return (
    <AuthProvider>
      <ToastContainer />
      <Routes>
        {/* Login sahifa */}
        <Route path="/login" element={<Login />} />

        {/* Himoyalangan sahifalar */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Asosiy />} />
          <Route path="asosiy" element={<Asosiy />} />
          <Route path="menagerlar" element={<Menagerlar />} />
          <Route path="adminlar" element={<Adminlar />} />
          <Route path="ustozlar" element={<Ustozlar />} />
          <Route path="studentlar" element={<Studentlar />} />
          <Route path="guruhlar" element={<Guruhlar />} />
          <Route path="kurslar" element={<Kurslar />} />
          <Route path="payment" element={<Payment />} />
          <Route path="sozlamalar" element={<Sozlamalar />} />
          <Route path="profile" element={<Profile />} />
          <Route path="chiqish" element={<Chiqish />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;
