import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "./auth.api";
import { loginSchema, type LoginInput } from "./auth.schema";
import { useNavigate } from "react-router";
import { setToken, setRole, setUserId } from "./token";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setToken(data.token);
      setRole(data.user.role);
      setUserId(data.user.id);
      navigate("/admin", { replace: true });
    },
  });
  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <form
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
        noValidate
        className="w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-semibold">Login Admin</h1>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        {mutation.isError && (
          <p role="alert" className="text-sm text-destructive">
            {mutation.error.message}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={mutation.isPending}>
          {mutation.isPending ? "Memproses..." : "Masuk"}
        </Button>
      </form>
    </main>
  );
}
