// src/hooks/useAuth.js
// Helper hook to access AuthContext easily

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/**
 * Custom hook that returns the auth context value.
 * Usage: const { user, login, signup, logout, loading } = useAuth();
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
