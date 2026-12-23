"use client";

import { ArrowUpRight, Globe2, ChevronRight, BriefcaseBusiness, Building2, FileText, FolderKanban, Image, Inbox, LayoutDashboard, LogOut, Menu, Settings, Shapes, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { signOut } from "@/app/admin/actions";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Overview", items: [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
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
                      <span className="admin-nav-icon"><Icon size={19} aria-hidden="true"/></span><span>{item.label}</span>{active?.href===item.href && <ChevronRight size={16} className="admin-nav-chevron" aria-hidden="true"/>}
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
          <Logo stacked className="admin-brand-logo shrink-0"/>
          <div className="admin-brand-divider"/><div><p className="admin-brand-label">ADMIN</p><p className="admin-brand-title">Control centre</p></div>
        </div>
        <WorkspaceNavigation pathname={pathname} identity={identity}/>
      </aside>

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button ref={trigger} type="button" className="admin-menu-trigger" onClick={openMenu} aria-label="Open administration menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="admin-navigation-drawer"><Menu size={24} aria-hidden="true"/></button>
            <div className="admin-mobile-brand"><Logo stacked className="admin-brand-logo"/></div>
            <div className="admin-header-title"><p>TARISPACE / ADMINISTRATION</p><strong>{currentItem(pathname)?.label || "Workspace"}</strong></div>
          </div>
          <div className="admin-topbar-actions">
            <Link href="/" target="_blank" rel="noopener noreferrer" className="admin-view-site" aria-label="View public website"><Globe2 size={18} aria-hidden="true"/><span>View website</span><ArrowUpRight size={15} aria-hidden="true" className="admin-external-arrow"/></Link>
            <span className="admin-top-identity" title={identity.fullName||"Administrator"}><span className="admin-top-avatar"><ShieldCheck size={20} aria-hidden="true"/></span><span className="admin-top-user"><strong>{identity.fullName||"Administrator"}</strong><small>Administrator</small></span></span>
          </div>
        </header>
        <div id="admin-content" tabIndex={-1} className="admin-content">{children}</div>
      </div>

      <dialog ref={drawer} id="admin-navigation-drawer" className="admin-drawer" aria-labelledby="admin-drawer-title"
        onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }}
        onClick={event => { if (event.target === event.currentTarget) closeMenu(); }}>
        <div className="admin-drawer-panel">
          <div className="admin-drawer-heading">
            <div className="admin-sidebar-brand admin-drawer-brand"><Logo stacked className="admin-brand-logo shrink-0"/><div className="admin-brand-divider"/><div><p className="admin-brand-label">ADMIN</p><h2 id="admin-drawer-title">Control centre</h2></div></div>
            <button ref={closeButton} type="button" className="admin-menu-close" onClick={closeMenu} aria-label="Close administration menu"><X size={22} aria-hidden="true"/></button>
          </div>
          <WorkspaceNavigation pathname={pathname} identity={identity} onNavigate={closeMenu}/>
        </div>
      </dialog>
    </div>
  );
}
