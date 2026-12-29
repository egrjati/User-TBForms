import { createBrowserRouter } from "react-router";
import PublicFormPage from "@/features/public-form/PublicFormPage";
import Login from "@/features/auth/Login";
import NotFoundPage from "@/pages/NotFoundPage";
import RequireAuth from "@/features/auth/RequireAuth";
import AdminDashboard from "./pages/AdminDashboard";
import RequireSuperAdmin from "@/features/auth/RequireSuperAdmin";
import ManageUsers from "./features/users/ManageUsers";
import AdminLayout from "@/components/layout/AdminLayout";
import FormList from "@/features/forms/FormList";
import CreateForm from "@/features/forms/CreateForm";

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
          { path: "/admin/forms", element: <FormList /> },
          { path: "/admin/forms/new", element: <CreateForm /> },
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
