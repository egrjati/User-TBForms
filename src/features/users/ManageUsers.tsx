import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@/features/users/user.api";
import CreateUserForm from "@/features/users/CreateUserForm";
import UserStatusButton from "@/features/users/UserStatusButton";
import ResetPasswordButton from "@/features/users/ResetPassword";
import { DeleteUserButton } from "@/features/users/DeleteUser";

export default function ManageUsers() {
  const {
    data: users,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isPending) return <p className="p-4">Memuat...</p>;
  if (isError) return <p className="p-4 text-destructive">{error.message}</p>;

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-semibold">Kelola User</h1>
      <CreateUserForm />

      <div className="overflow-x-auto rounded-lg bg-white">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="border-b">
            <tr className="text-center">
              <th className="p-3">Nama</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b last:border-0 text-center">
                <td className="p-3">{user.nama}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.role}</td>
                <td className="p-3">
                  {user.role === "SUPERADMIN" ? (
                    <p className="p-3 text-sky-700">Aktif</p>
                  ) : (
                    <UserStatusButton user={user} />
                  )}
                </td>
                <td className="p-3">
                  {user.role !== "SUPERADMIN" && (
                    <div className="flex justify-center gap-2">
                      <ResetPasswordButton user={user} />
                      <DeleteUserButton id={user.id} nama={user.nama} />
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
