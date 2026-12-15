"use client";

import { useActionState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { loginAdmin, type LoginState } from "@/app/admin/login/actions";

const initial: LoginState = { status: "idle" };

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(loginAdmin, initial);
  const [, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  // Validasi di browser dulu, lalu kirim ke Server Action di dalam transition
  // agar `pending` dari useActionState ikut terbarui.
  const onSubmit = (values: LoginInput) => {
    const fd = new FormData();
    fd.set("email", values.email);
    fd.set("password", values.password);
    startTransition(() => formAction(fd));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
      {state.status === "error" && (
        <p role="alert" className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.message}
        </p>
      )}
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-forest">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-err" : undefined}
          {...register("email")}
          className="h-12 w-full rounded-xl border border-sand bg-white px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-danger"
        />
        {errors.email && <p id="email-err" role="alert" className="mt-1.5 text-sm text-danger">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-forest">Kata sandi</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "pw-err" : undefined}
          {...register("password")}
          className="h-12 w-full rounded-xl border border-sand bg-white px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-danger"
        />
        {errors.password && <p id="pw-err" role="alert" className="mt-1.5 text-sm text-danger">{errors.password.message}</p>}
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        <Lock className="size-4" /> {pending ? "Memeriksa..." : "Masuk"}
      </Button>
    </form>
  );
}
