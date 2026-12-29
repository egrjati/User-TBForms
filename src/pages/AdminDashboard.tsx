import Sidebar from "@/components/layout/Sidebar";

function AdminDashboard() {
  return (
    <div className="flex">
      <aside>
        <Sidebar />
      </aside>

      <main className=" min-h-screen w-full bg-sky-300"></main>
    </div>
  );
}
export default AdminDashboard;
