// Cek Sudah login atau belum

import { Navigate, Outlet } from "react-router";
import { getToken } from "./token";

export default function RequireAuth() {
  return getToken() ? <Outlet /> : <Navigate to="/login" replace />;
}
