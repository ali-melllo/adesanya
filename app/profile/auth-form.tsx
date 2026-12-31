"use client";
import { useFormik } from "formik";
import { m } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useSignInMutation } from "@/lib/features/auth/auth-api";
import { getApiErrorMessage } from "@/lib/features/orders/orders-api";
import { PasswordInput } from "./password";

export function AuthForm() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [signIn, { error, reset }] = useSignInMutation();
  const register = mode === "register";
  const f = useFormik({
    initialValues: { username: "", password: "", confirm: "" },
    validate: (v) => {
      const e: Partial<typeof v> = {};
      if (!/^[a-z0-9_]{3,20}$/i.test(v.username.trim())) e.username = "3–20 letters, numbers or _";
      if (v.password.length < 8) e.password = "At least 8 characters";
      if (register && v.confirm !== v.password) e.confirm = "Passwords don’t match";
      return e;
    },
    onSubmit: async (v) => { await signIn({ mode, username: v.username, password: v.password }); },
  });
  const field = (name: "username" | "password" | "confirm", label: string) => {
    const bad = f.touched[name] && f.errors[name];
    const props = { id: name, ...f.getFieldProps(name), "aria-invalid": !!bad, autoComplete: name === "username" ? "username" : register ? "new-password" : "current-password",
      className: `h-12 w-full rounded-xl border bg-surface px-4 pr-10 outline-none focus:border-primary ${bad ? "border-primary" : "border-border"}` };
    return (
      <div>
        <label htmlFor={name} className="mb-1 block text-sm font-semibold">{label}</label>
        {name === "username" ? <input {...props} /> : <PasswordInput {...props} />}
        <p role="alert" className="h-4 text-xs text-primary">{bad}</p>
      </div>
    );
  };
  return (
    <main id="main" className="container-page grid min-h-[calc(100dvh-13rem)] place-items-center py-4">
      <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm rounded-3xl border border-border bg-surface/70 p-6 shadow-2xl backdrop-blur-xl">
        <h1 className="font-display text-2xl font-extrabold">{register ? "Join adesanya" : "Welcome back"}</h1>
        <div className="my-4 grid grid-cols-2 rounded-full bg-surface-2 p-1">
          {(["login", "register"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={mode === k} onClick={() => { setMode(k); f.resetForm(); reset(); }} className={`relative rounded-full py-2 text-sm font-semibold ${mode === k ? "text-white" : ""}`}>
              {mode === k ? <m.span layoutId="auth-tab" className="absolute inset-0 rounded-full bg-primary" /> : null}
              <span className="relative">{k === "login" ? "Log in" : "Sign up"}</span>
            </button>
          ))}
        </div>
        <form onSubmit={f.handleSubmit} noValidate className="space-y-1">
          {field("username", "Username")}
          {field("password", "Password")}
          {register ? field("confirm", "Confirm password") : null}
          {error ? <p role="alert" className="rounded-lg bg-primary/10 p-2 text-sm">{getApiErrorMessage(error)}</p> : null}
          <Button type="submit" size="lg" className="w-full" disabled={f.isSubmitting}>{f.isSubmitting ? "Please wait…" : register ? "Create account" : "Log in"}</Button>
        </form>
      </m.div>
    </main>
  );
}
