import type React from "react";
import { Navigate } from "react-router";
import LoadingLayout from "../../layouts/LoadingLayout";
import useAuth from "../providers/auth/useAuth";

interface RouteProtectionProps {
  children: React.ReactNode;
  auth?: boolean;
}

function RouteProtection({ children, auth = false }: RouteProtectionProps) {
  const { isInitializing, user } = useAuth();
  if (isInitializing) return <LoadingLayout />;
  if (auth && user) return <Navigate to="/" />;
  if (!auth && !user) return <Navigate to="/auth" />;
  return children;
}

export default RouteProtection;
