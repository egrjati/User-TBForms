import { createBrowserRouter } from "react-router";
import PublicFormPage from "@/features/public-form/PublicFormPage";
import Login from "@/features/auth/Login";
import NotFoundPage from "@/pages/NotFoundPage";
import RequireAuth from "@/features/auth/RequireAuth";
import AdminDashboard from "./pages/AdminDashboard";

export const router = createBrowserRouter([
  { path: "/f/:slug", element: <PublicFormPage /> },
  { path: "/login", element: <Login /> },
  {
    element: <RequireAuth />,
    children: [{ path: "/admin", element: <AdminDashboard /> }],
  },
  { path: "*", element: <NotFoundPage /> },
]);
