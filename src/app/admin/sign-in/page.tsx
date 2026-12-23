import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck, LayoutDashboard, LockKeyhole } from "lucide-react";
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
    <section className="admin-auth-screen admin-signin-screen">
      <aside className="admin-signin-brand">
        <div className="admin-signin-brand-top">
          <Logo stacked/>
          <span className="admin-brand-label">TARISPACE DIGITAL SOLUTIONS LTD</span>
        </div>
        <div className="admin-signin-brand-content">
          <span className="admin-signin-kicker"><LockKeyhole size={15} aria-hidden="true"/> PRIVATE WORKSPACE</span>
          <h2>Manage what<br/>moves us <span>forward.</span></h2>
          <p>One workspace for managing corporate content, company information and business inquiries.</p>
          <div className="admin-signin-brand-rule" aria-hidden="true"/>
        </div>
        <div className="admin-signin-brand-footer"><LayoutDashboard size={20} aria-hidden="true"/> Administration workspace</div>
        <span className="admin-signin-mark" aria-hidden="true">T</span>
      </aside>

      <div className="admin-signin-main">
        <div className="admin-signin-mobile-brand"><Logo stacked/></div>
        <div className="admin-signin-card">
          <span className="admin-signin-kicker"><ShieldCheck size={16} aria-hidden="true"/> ADMINISTRATOR ACCESS</span>
          <h1>Welcome back.</h1>
          <p className="admin-signin-description">Sign in to your Tarispace administration workspace.</p>
          {!configured && (
            <p className="mt-6 rounded-xl border border-gold/30 bg-gold/8 p-4 text-sm leading-6">
              <strong>Setup required.</strong> Add the documented Supabase environment variables before sign-in can operate.
            </p>
          )}
          <Suspense fallback={<p className="mt-8 text-sm text-muted-foreground">Preparing secure sign in…</p>}>
            <SignInForm configured={configured} />
          </Suspense>
        </div>
        <Link href="/" className="admin-signin-back"><ArrowLeft size={16} aria-hidden="true"/> Return to website</Link>
      </div>
    </section>
  );
}
