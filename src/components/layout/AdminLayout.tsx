import { Outlet } from "react-router";
import Sidebar from "@/components/layout/Sidebar";

export default function AdminLayout() {
  return (
    <div className="flex">
      <aside>
        <Sidebar />
      </aside>

      <main className="min-h-screen w-full min-w-0 bg-sky-300">
        <Outlet />
      </main>
    </div>
  );
}
