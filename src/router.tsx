import { createBrowserRouter } from "react-router";
import PublicFormPage from "@/features/public-form/PublicFormPage";
import Login from "@/features/auth/Login";
import NotFoundPage from "@/pages/NotFoundPage";
import RequireAuth from "@/features/auth/RequireAuth";
import AdminDashboard from "./pages/AdminDashboard";
import RequireSuperAdmin from "@/features/auth/RequireSuperAdmin";
import ManageUsers from "./pages/ManageUsers";
import AdminLayout from "@/components/layout/AdminLayout";

export const router = createBrowserRouter([
  { path: "/f/:slug", element: <PublicFormPage /> },
  { path: "/login", element: <Login /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: "/admin", element: <AdminDashboard /> },
          {
            element: <RequireSuperAdmin />,
            children: [{ path: "/admin/users", element: <ManageUsers /> }],
          },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
