import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  FileText,
  ListChecks,
  MoreHorizontal,
  Pencil,
  Search,
} from "lucide-react";
import { Link } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getRole, getUserId } from "@/features/auth/token";
import { getForms } from "./form.api";
import TransferOwnerSelect from "./TransferOwnerSelect";
import StatusSelect from "./StatusSelect";
import DeleteFormButton from "./DeleteButton";
import CopyLinkButton from "./CopyLinkButton";

const menuLink =
  "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted";

export default function FormList() {
  const isSuperAdmin = getRole() === "SUPERADMIN";
  const userId = getUserId();
  const [search, setSearch] = useState("");
  const {
    data: forms,
    isPending,
    isError,
    error,
  } = useQuery({ queryKey: ["forms"], queryFn: getForms });

  if (isPending) return <p className="p-4">Memuat...</p>;
  if (isError) return <p className="p-4 text-destructive">{error.message}</p>;

  const filtered = forms.filter((form) =>
    form.judul.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-2xl font-semibold">Daftar Form</h1>

        <label className="ml-auto flex w-64 items-center gap-2 rounded-lg border bg-white px-3 py-2">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul form"
            aria-label="Cari judul form"
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-y-2 whitespace-nowrap text-left text-sm">
          <thead className="text-muted-foreground">
            <tr className="[&>th]:bg-neutral-200/70 [&>th]:p-4 [&>th]:font-medium [&>th:first-child]:rounded-l-xl [&>th:last-child]:rounded-r-xl">
              <th>Nama</th>
              <th>Status</th>
              <th>Link form</th>
              <th>Respons</th>
              <th className="w-16">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((form) => (
              <tr
                key={form.id}
                className="[&>td]:bg-white [&>td]:p-4 [&>td:first-child]:rounded-l-xl [&>td:last-child]:rounded-r-xl"
              >
                <td>
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg border p-2 text-indigo-600">
                      <FileText className="size-5" />
                    </span>
                    <div>
                      <Link
                        to={`/admin/forms/${form.id}/questions`}
                        className="text-base font-medium hover:underline"
                      >
                        {form.judul}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        Pemilik: {form.user.nama}
                      </p>
                    </div>
                  </div>
                </td>
                <td>
                  <StatusSelect form={form} />
                </td>
                <td>
                  <CopyLinkButton form={form} />
                </td>
                <td>
                  <Link
                    to={`/admin/forms/${form.id}/responses`}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                    })}
                  >
                    Lihat hasil
                  </Link>
                </td>
                <td>
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Aksi untuk ${form.judul}`}
                        />
                      }
                    >
                      <MoreHorizontal />
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-52 gap-1 p-1.5">
                      <Link
                        to={`/admin/forms/${form.id}/questions`}
                        className={menuLink}
                      >
                        <ListChecks className="size-4" /> Pertanyaan
                      </Link>

                      {form.userId === userId && (
                        <Link
                          to={`/admin/forms/${form.id}/edit`}
                          className={menuLink}
                        >
                          <Pencil className="size-4" /> Edit
                        </Link>
                      )}

                      {isSuperAdmin && (
                        <div className="border-t px-2 pt-2 pb-1">
                          <p className="mb-1 text-xs text-muted-foreground">
                            Pindah pemilik
                          </p>
                          <TransferOwnerSelect form={form} />
                        </div>
                      )}

                      {form.userId === userId && (
                        <div className="border-t px-2 pt-2 pb-1">
                          <DeleteFormButton form={form} />
                        </div>
                      )}
                    </PopoverContent>
                  </Popover>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="p-4 text-center text-muted-foreground">
            {forms.length === 0
              ? "Belum ada form."
              : "Tidak ada form dengan judul itu."}
          </p>
        )}
      </div>
    </div>
  );
}
