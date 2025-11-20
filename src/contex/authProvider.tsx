import { useState } from "react";
import { AuthContext, type User } from "./authContex";
import type { PhoneTypes } from "../components/home/walletBar";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser || storedUser === "undefined" || storedUser === "null") {
        return null;
      }

      return JSON.parse(storedUser);
    } catch (error) {
      console.error("Auth parsing error:", error);
      return null;
    }
  });

  const [phone, setPhone] = useState<PhoneTypes[]>(() => {
    try {
        const stored = localStorage.getItem("phone");
        const parsed = stored ? JSON.parse(stored) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
    });

    const setPhoneAndSave = (value: PhoneTypes[] | ((prev: PhoneTypes[]) => PhoneTypes[])) => {
      const newValue = typeof value === "function" ? value(phone) : value;

      if (!Array.isArray(newValue)) {
        console.error("Phone must be an array:", newValue);
        return;
      }

      localStorage.setItem("phone", JSON.stringify(newValue));
      setPhone(newValue);
    };

  const setUserAndSave = (user: User | null) => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setPhone([])
  };

  return (
    <AuthContext.Provider value={{ user, phone, setPhone:setPhoneAndSave, setUser: setUserAndSave, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
