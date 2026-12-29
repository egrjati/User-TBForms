import { Navigate, Outlet } from "react-router";
import { getRole } from "./token";

export default function RequireSuperAdmin() {
  if (getRole() !== "SUPERADMIN") {
    return <Navigate to="/admin" replace />;
  }
  return <Outlet />;
}
