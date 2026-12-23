"use client";

import { ArrowUpRight, ChevronRight, BriefcaseBusiness, Building2, FileText, FolderKanban, Image, Inbox, LayoutDashboard, LogOut, Menu, Settings, Shapes, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { signOut } from "@/app/admin/actions";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Overview", items: [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  ] },
  { label: "Website content", items: [
    { href: "/admin/services", label: "Services", icon: Shapes },
    { href: "/admin/solutions", label: "Solutions", icon: Building2 },
    { href: "/admin/insights", label: "Insights", icon: FileText },
    { href: "/admin/case-studies", label: "Case studies", icon: FolderKanban },
    { href: "/admin/careers", label: "Careers", icon: BriefcaseBusiness },
    { href: "/admin/media", label: "Media", icon: Image },
  ] },
  { label: "Company", items: [
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ] },
] as const;

type Identity = { email: string | null; fullName: string | null };

function currentItem(pathname: string) {
  return navigation.flatMap(group => [...group.items]).find(item =>
    item.href === "/admin" ? pathname === item.href : pathname === item.href || pathname.startsWith(item.href + "/"),
  );
}

function WorkspaceNavigation({ pathname, identity, onNavigate }: { pathname: string; identity: Identity; onNavigate?: () => void }) {
  const active = currentItem(pathname);
  return (
    <>
      <nav className="admin-nav" aria-label="Administration">
        {navigation.map(group => (
          <div key={group.label} className="admin-nav-group">
            <p>{group.label}</p>
            <ul>
              {group.items.map(item => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onNavigate} aria-current={active?.href === item.href ? "page" : undefined}
                      className={cn("admin-nav-link", active?.href === item.href && "admin-nav-active")}>
                      <Icon size={18} aria-hidden="true"/>{item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="admin-account">
        <div className="admin-identity">
          <span className="admin-avatar"><ShieldCheck size={18} aria-hidden="true" /></span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{identity.fullName || "Tarispace administrator"}</p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">{identity.email || "Administrator"}</p>
          </div>
        </div>
        <form action={signOut}><button type="submit" className="admin-signout"><LogOut size={17} aria-hidden="true"/>Sign out</button></form>
      </div>
    </>
  );
}

export function AdminShell({ children, identity }: { children: ReactNode; identity: Identity }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function openMenu() {
    if (!drawer.current || drawer.current.open) return;
    drawer.current.showModal();
    setOpen(true);
    closeButton.current?.focus();
  }
  function closeMenu() {
    drawer.current?.close();
  }
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const dismiss = () => drawer.current?.close();
    const onResize = () => { if (desktop.matches) dismiss(); };
    desktop.addEventListener("change", onResize);
    window.addEventListener("popstate", dismiss);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onResize);
      window.removeEventListener("popstate", dismiss);
    };
  }, [open]);

  return (
    <div className="admin-shell">
      <a href="#admin-content" className="admin-skip-link">Skip to workspace</a>
      <aside className="admin-sidebar" aria-label="Administration sidebar">
        <div className="admin-sidebar-brand">
          <Logo compact className="shrink-0"/>
          <div><p className="admin-brand-label">Tarispace</p><p className="admin-brand-title">Admin workspace</p></div>
        </div>
        <WorkspaceNavigation pathname={pathname} identity={identity}/>
      </aside>

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="flex min-w-0 items-center gap-3">
            <button ref={trigger} type="button" className="admin-menu-trigger" onClick={openMenu} aria-label="Open administration menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="admin-navigation-drawer"><Menu size={21} aria-hidden="true"/></button>
            <div className="min-w-0">
              <span className="admin-breadcrumb"><Link href="/admin">Workspace</Link><ChevronRight size={14} aria-hidden="true"/><strong>{currentItem(pathname)?.label || "Administration"}</strong></span>
            </div>
          </div>
          <div className="admin-topbar-actions"><span className="admin-secure-label"><ShieldCheck size={15} aria-hidden="true"/> Administrator</span><Link href="/" target="_blank" rel="noopener noreferrer" className="admin-view-site"><span>View website</span> <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
        </header>
        <div id="admin-content" tabIndex={-1} className="admin-content">{children}</div>
      </div>

      <dialog ref={drawer} id="admin-navigation-drawer" className="admin-drawer" aria-labelledby="admin-drawer-title"
        onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }}
        onClick={event => { if (event.target === event.currentTarget) closeMenu(); }}>
        <div className="admin-drawer-panel">
          <div className="admin-drawer-heading">
            <div className="admin-sidebar-brand admin-drawer-brand"><Logo compact className="shrink-0"/><div><p className="admin-brand-label">Tarispace</p><h2 id="admin-drawer-title">Admin workspace</h2></div></div>
            <button ref={closeButton} type="button" className="admin-menu-close" onClick={closeMenu} aria-label="Close administration menu"><X size={22} aria-hidden="true"/></button>
          </div>
          <WorkspaceNavigation pathname={pathname} identity={identity} onNavigate={closeMenu}/>
        </div>
      </dialog>
    </div>
  );
}
