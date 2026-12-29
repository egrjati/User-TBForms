import { NavLink } from "react-router";
import LogoutButton from "@/features/auth/LogoutButton";
import { getRole } from "@/features/auth/token";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm ${
    isActive ? "bg-sky-100 font-medium" : "hover:bg-gray-100"
  }`;

function Sidebar() {
  const isSuperAdmin = getRole() === "SUPERADMIN";

  return (
    <div className="min-h-screen w-64 flex flex-col p-4 justify-between bg-white">
      <div>
        <p className="mb-4 text-center font-semibold">Admin Dashboard</p>

        <nav className="flex flex-col gap-1">
          <NavLink to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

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
