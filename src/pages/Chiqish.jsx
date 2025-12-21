import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const Chiqish = () => {
  const { logout } = useAuth();

  useEffect(() => {
    logout();
  }, []);

  return null;
};

export default Chiqish;
