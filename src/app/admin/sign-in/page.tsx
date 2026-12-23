import type { Metadata } from "next";
import { ArrowLeft, FileText, Inbox, Settings2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { SignInForm } from "@/app/admin/sign-in/sign-in-form";
import { Logo } from "@/components/logo";
import { Mark } from "@/components/corporate-ui";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Administrator Sign In",
  robots: { index: false, follow: false },
};

const workspaceTools = [
  { label: "Website content", icon: FileText },
  { label: "Business inquiries", icon: Inbox },
  { label: "Company settings", icon: Settings2 },
];

export default function AdminSignInPage() {
  const configured = isSupabaseConfigured();

  return (
    <section className="admin-auth-screen admin-login-page" aria-labelledby="admin-login-title">
      <header className="admin-login-header">
        <div className="admin-login-header-inner">
          <div className="admin-login-brand">
            <Logo stacked className="shrink-0"/>
            <span className="admin-login-company">Tarispace Digital Solutions Ltd</span>
          </div>
          <Link href="/" className="admin-login-back">
            <ArrowLeft size={18} aria-hidden="true"/>
            <span className="admin-login-back-long">Return to website</span>
            <span className="admin-login-back-short">Website</span>
          </Link>
        </div>
      </header>

      <div className="admin-login-body">
        <Mark className="admin-login-watermark"/>
        <div className="admin-login-layout">
          <div className="admin-login-intro">
            <p className="admin-login-kicker">TARISPACE ADMINISTRATION</p>
            <p className="admin-login-headline">Your company.<br/><span>Your workspace.</span></p>
            <p className="admin-login-intro-copy">
              Manage the Tarispace website, corporate content and business inquiries from one dedicated workspace.
            </p>
            <ul className="admin-login-tools" aria-label="Administration tools">
              {workspaceTools.map(({label, icon: Icon}) => (
                <li key={label}><Icon size={19} aria-hidden="true"/><span>{label}</span></li>
              ))}
            </ul>
          </div>

          <div className="admin-login-card">
            <div className="admin-login-card-heading">
              <p className="admin-login-kicker admin-login-card-kicker"><ShieldCheck size={17} aria-hidden="true"/> RESTRICTED ACCESS</p>
              <h1 id="admin-login-title">Welcome back.</h1>
              <p>Sign in with your administrator credentials to access your Tarispace workspace.</p>
            </div>
            {!configured && (
              <p className="admin-login-setup" role="status">
                <strong>Setup required.</strong> Administrator authentication is not configured in this environment.
              </p>
            )}
            <Suspense fallback={<p className="mt-8 text-sm text-muted-foreground">Preparing secure sign in…</p>}>
              <SignInForm configured={configured}/>
            </Suspense>
          </div>
        </div>
      </div>

      <footer className="admin-login-footer">
        <div className="admin-login-footer-inner">
          <span>Tarispace Digital Solutions Ltd</span>
          <span><ShieldCheck size={15} aria-hidden="true"/> Private administration workspace</span>
        </div>
      </footer>
    </section>
  );
}
