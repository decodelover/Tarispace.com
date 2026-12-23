"use client";

import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { useActionState, useState } from "react";
import { signIn, type SignInState } from "@/app/admin/sign-in/actions";
import { Button } from "@/components/ui/button";

const initialState: SignInState = { error: null };

const inputClass =
  "h-12 w-full rounded-xl border border-input bg-white pr-12 pl-12 text-base sm:text-sm shadow-xs transition-[border-color,box-shadow] placeholder:text-foreground/35 hover:border-gold-dark/50 focus-visible:border-gold-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/15 disabled:cursor-not-allowed disabled:bg-milk disabled:opacity-60";

export function SignInForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(signIn, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="mt-7 space-y-5">
      {/* Email */}
      <div>
        <label htmlFor="email" className="admin-auth-label">Email address</label>
        <div className="relative mt-2">
        <Mail
          className="pointer-events-none absolute top-1/2 left-4 size-[1.05rem] -translate-y-1/2 text-foreground/35"
          aria-hidden="true"
        />
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          inputMode="email"
          placeholder="Administrator email"
          required
          disabled={!configured || pending}
          className={inputClass}
        />
        </div>
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password" className="admin-auth-label">Password</label>
        <div className="relative mt-2">
        <LockKeyhole
          className="pointer-events-none absolute top-1/2 left-4 size-[1.05rem] -translate-y-1/2 text-foreground/35"
          aria-hidden="true"
        />
        <input
          id="password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Password"
          required
          minLength={8}
          disabled={!configured || pending}
          className={inputClass}
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          disabled={!configured || pending}
          className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-foreground/40 transition-colors hover:bg-milk hover:text-gold-dark"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeOff className="size-[1.05rem]" aria-hidden="true" />
          ) : (
            <Eye className="size-[1.05rem]" aria-hidden="true" />
          )}
        </button>
        </div>
      </div>

      {/* Error message */}
      {state.error && (
        <p
          role="alert"
          className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-6 text-red-800"
        >
          <AlertCircle
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          {state.error}
        </p>
      )}

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        disabled={!configured || pending}
        className="admin-auth-submit mt-1.5 h-12 w-full rounded-xl text-sm"
      >
        {pending ? "Verifying…" : "Sign in securely"}
        <ArrowRight
          className="transition-transform group-hover/button:translate-x-1"
          aria-hidden="true"
        />
      </Button>

      {/* Security note */}
      <p className="flex items-start justify-center gap-2 pt-1 text-center text-[0.7rem] leading-5 text-muted-foreground">
        <ShieldCheck
          className="mt-0.5 size-3.5 shrink-0 text-gold-dark"
          aria-hidden="true"
        />
        Secure, restricted access for authorised administrators only.
      </p>
    </form>
  );
}
