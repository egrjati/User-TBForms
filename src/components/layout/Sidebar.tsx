import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import {
  ChevronDown,
  FileText,
  LayoutDashboard,
  List,
  PlusCircle,
  Users,
} from "lucide-react";
import LogoutButton from "@/features/auth/LogoutButton";
import { getRole } from "@/features/auth/token";

const baseClass =
  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white";
const idleClass = "text-blue-100 hover:bg-white/10 hover:text-white";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `${baseClass} ${isActive ? "bg-white font-medium text-[#2556af] shadow-sm" : idleClass}`;

function Sidebar() {
  const isSuperAdmin = getRole() === "SUPERADMIN";
  const { pathname } = useLocation();
  const inForms = pathname.startsWith("/admin/forms");
  const [formOpen, setFormOpen] = useState(inForms);

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col justify-between overflow-y-auto bg-[#2556af] p-4">
      <div>
        <div className="mb-4 flex items-center justify-center border-b border-white/15 px-2 pb-4 text-white">
          <p className="font-semibold text-xl text-center">TBForm</p>
        </div>

        <nav className="flex flex-col gap-1">
          <NavLink to="/admin" end className={linkClass}>
            <LayoutDashboard className="size-4" /> Dashboard
          </NavLink>

          <button
            type="button"
            aria-expanded={formOpen}
            onClick={() => setFormOpen(!formOpen)}
            className={`${baseClass} ${idleClass} ${inForms ? "font-medium text-white" : ""}`}
          >
            <FileText className="size-4" /> Kelola Form
            <ChevronDown
              className={`ml-auto size-4 transition-transform ${formOpen ? "rotate-180" : ""}`}
            />
          </button>

          {formOpen && (
            <div className="ml-5 flex flex-col gap-1 border-l border-white/20 pl-3">
              <NavLink to="/admin/forms/new" className={linkClass}>
                <PlusCircle className="size-4" /> Buat Form
              </NavLink>
              <NavLink to="/admin/forms" end className={linkClass}>
                <List className="size-4" /> Daftar Form
              </NavLink>
            </div>
          )}

          {isSuperAdmin && (
            <NavLink to="/admin/users" className={linkClass}>
              <Users className="size-4" /> Kelola User
            </NavLink>
          )}
        </nav>
      </div>

      <LogoutButton />
    </aside>
  );
}

export default Sidebar;
