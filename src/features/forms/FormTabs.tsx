import { NavLink, useParams } from "react-router";

const tabClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 px-1 pb-2 ${
    isActive
      ? "border-blue-600 font-semibold"
      : "border-transparent text-gray-500"
  }`;

export default function FormTabs() {
  const { id } = useParams();

  return (
    <nav className="mb-4 flex gap-6 border-b">
      <NavLink to={`/admin/forms/${id}/questions`} className={tabClass}>
        Pertanyaan
      </NavLink>
      <NavLink to={`/admin/forms/${id}/categories`} className={tabClass}>
        Kategori & Bobot
      </NavLink>
    </nav>
  );
}
