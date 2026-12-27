import { createBrowserRouter } from "react-router";
import PublicFormPage from "@/features/public-form/PublicFormPage";
import Login from "./features/auth/Login";
import NotFoundPage from "@/pages/NotFoundPage";

export const router = createBrowserRouter([
  { path: "/f/:slug", element: <PublicFormPage /> },
  { path: "/login", element: <Login /> },
  { path: "*", element: <NotFoundPage /> },
]);
