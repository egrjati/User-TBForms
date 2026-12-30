import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import LogoutButton from "@/features/auth/LogoutButton";
import { getRole } from "@/features/auth/token";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm ${
    isActive ? "bg-sky-100 font-medium" : "hover:bg-gray-100"
  }`;

function Sidebar() {
  const isSuperAdmin = getRole() === "SUPERADMIN";
  const { pathname } = useLocation();
  const [formOpen, setFormOpen] = useState(pathname.startsWith("/admin/forms"));

  return (
    <div className="min-h-screen w-64 flex flex-col p-4 justify-between bg-[#2556af]">
      <div>
        <p className="mb-4 text-center font-semibold">Admin Dashboard</p>

        <nav className="flex flex-col gap-1">
          <NavLink to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

          <button
            type="button"
            aria-expanded={formOpen}
            onClick={() => setFormOpen(!formOpen)}
            className="flex justify-between rounded-md px-3 py-2 text-sm hover:bg-gray-100"
          >
            Manage Form <span>{formOpen ? "▾" : "▸"}</span>
          </button>

          {formOpen && (
            <div className="ml-3 flex flex-col gap-1">
              <NavLink to="/admin/forms" end className={linkClass}>
                Form
              </NavLink>
              <NavLink to="/admin/forms/new" className={linkClass}>
                Create Form
              </NavLink>
            </div>
          )}

          {isSuperAdmin && (
            <NavLink to="/admin/users" className={linkClass}>
              Kelola User
            </NavLink>
          )}
        </nav>
      </div>

      <LogoutButton />
    </div>
  );
}
export default Sidebar;
