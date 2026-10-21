import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { SignInForm } from "@/app/admin/sign-in/sign-in-form";
import { Logo } from "@/components/logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Administrator Sign In",
  robots: { index: false, follow: false },
};

export default function AdminSignInPage() {
  const configured = isSupabaseConfigured();

  return (
    <section className="admin-auth-screen fixed inset-0 z-[100] grid min-h-svh place-items-center overflow-y-auto bg-milk px-4 py-10 sm:px-6 sm:py-14">
      {/* Decorative top gold accent bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0"
      />

      {/* Subtle radial glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.04] blur-3xl"
      />

      <div className="relative w-full max-w-[26rem]">
        {/* ── Card ── */}
        <div className="rounded-2xl border border-foreground/8 bg-white px-6 py-8 shadow-[0_28px_80px_rgba(44,38,20,0.10)] sm:px-10 sm:py-10">
          {/* Logo */}
          <div className="flex justify-center">
            <Logo className="scale-90" />
          </div>

          {/* Heading area */}
          <div className="mt-7 text-center">
            <span className="mx-auto grid size-11 place-items-center rounded-full border border-gold/30 bg-gold/8 text-gold-dark">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <h1 className="mt-4 text-2xl font-semibold tracking-[-0.04em] sm:text-[1.75rem]">
              Administrator sign in
            </h1>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
              Restricted access for approved Tarispace administrators.
            </p>
          </div>

          {/* Setup warning */}
          {!configured && (
            <p className="mt-6 rounded-xl border border-gold/30 bg-gold/8 p-4 text-sm leading-6">
              <strong>Setup required.</strong> Add the documented Supabase
              environment variables before sign-in can operate.
            </p>
          )}

          {/* Form */}
          <Suspense
            fallback={
              <p className="mt-8 text-center text-sm text-muted-foreground">
                Preparing secure sign in…
              </p>
            }
          >
            <SignInForm configured={configured} />
          </Suspense>
        </div>

        {/* Back link */}
        <Link
          href="/"
          className="group mx-auto mt-5 flex w-fit items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold text-gold-dark transition-colors hover:text-foreground"
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Return to website
        </Link>
      </div>
    </section>
  );
}
