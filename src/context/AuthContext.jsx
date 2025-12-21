import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { signIn } from "../services/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔹 Sahifa yangilanganda userni tiklash
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userData = localStorage.getItem("userData");

    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  // 🔹 LOGIN
  const login = async (email, password) => {
    try {
      const data = await signIn(email, password);

      const token = data?.data?.token;
      const userData = data?.data?.user || { email };

      if (!token) {
        throw new Error("Token kelmadi");
      }

      localStorage.setItem("authToken", token);
      localStorage.setItem("userData", JSON.stringify(userData));
      setUser(userData);

      toast.success("Muvaffaqiyatli kirdingiz!", {
        autoClose: 2000,
      });

      navigate("/asosiy");
      return { success: true };
    } catch (error) {
      console.error("Login xatosi:", error);
      toast.error("Email yoki parol noto‘g‘ri!");
      return { success: false };
    }
  };

  // 🔹 LOGOUT
  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, loading, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
