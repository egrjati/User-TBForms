import LogoutButton from "@/features/auth/LogoutButton";

function Sidebar() {
  return (
    <div className="min-h-screen w-64 flex flex-col p-4 justify-between bg-white">
      <main className="flex flex-col">
        <h1 className="text-center text-md">Admin Dashboard</h1>
      </main>

      <LogoutButton />
    </div>
  );
}
export default Sidebar;
