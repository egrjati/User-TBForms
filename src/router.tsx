import { createBrowserRouter } from "react-router";
import PublicFormPage from "@/features/public-form/PublicFormPage";
import NotFoundPage from "@/pages/NotFoundPage";

export const router = createBrowserRouter([
  { path: "/f/:slug", element: <PublicFormPage /> },
  { path: "*", element: <NotFoundPage /> },
]);
