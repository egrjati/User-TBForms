import { useQuery } from "@tanstack/react-query";
import { getRole, getUserId } from "@/features/auth/token";
import { getForms } from "./form.api";
import TransferOwnerSelect from "./TransferOwnerSelect";
import { Link } from "react-router";
import StatusSelect from "./StatusSelect";
import DeleteFormButton from "./DeleteButton";
import CopyLinkButton from "./CopyLinkButton";

export default function FormList() {
  const isSuperAdmin = getRole() === "SUPERADMIN";
  const {
    data: forms,
    isPending,
    isError,
    error,
  } = useQuery({ queryKey: ["forms"], queryFn: getForms });

  if (isPending) return <p className="p-4">Memuat...</p>;
  if (isError) return <p className="p-4 text-destructive">{error.message}</p>;

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-semibold">Daftar Form</h1>

      <div className="overflow-x-auto rounded-lg bg-white">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="border-b">
            <tr>
              <th className="p-3">Judul</th>
              <th className="p-3">Status</th>
              <th className="p-3">Pemilik</th>
              <th className="p-3">Link Form</th>
              <th className="p-3">Ownership</th>
              {isSuperAdmin && <th className="p-3">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {forms.map((form) => (
              <tr key={form.id} className="border-b last:border-0">
                <td className="p-3">{form.judul}</td>
                <td className="p-3">
                  <StatusSelect form={form} />
                </td>
                <td className="p-3">{form.user.nama}</td>
                <td className="p-3">
                  <CopyLinkButton form={form} />
                </td>
                <td className="p-3">
                  {isSuperAdmin && <TransferOwnerSelect form={form} />}
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/admin/forms/${form.id}/questions`}
                      className="text-sm text-sky-700 underline"
                    >
                      Pertanyaan
                    </Link>

                    {form.userId === getUserId() && (
                      <Link
                        to={`/admin/forms/${form.id}/edit`}
                        className="text-sm text-sky-700 underline"
                      >
                        Edit
                      </Link>
                    )}

                    {form.userId === getUserId() && (
                      <DeleteFormButton form={form} />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
