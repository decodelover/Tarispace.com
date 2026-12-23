"use client";

import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/site";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    closeRef.current?.focus();
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnHistory = () => dialogRef.current?.close();
    window.addEventListener("popstate", closeOnHistory);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("popstate", closeOnHistory);
    };
  }, [open]);

  return (
    <div className="corp-menu">
      <button
        type="button"
        ref={triggerRef}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="site-navigation-menu"
        aria-label="Open navigation menu"
        className="corp-menu-toggle"
        onClick={openMenu}
      >
        <span className="corp-menu-label">Menu</span>
        <span className="corp-hamburger" aria-hidden="true"><span/><span/><span/></span>
      </button>

      <dialog
        ref={dialogRef}
        id="site-navigation-menu"
        aria-labelledby="site-navigation-title"
        className="corp-menu-dialog corp-menu-polished"
        onClose={() => { setOpen(false); triggerRef.current?.focus({ preventScroll: true }); }}
        onClick={event => { if (event.target === event.currentTarget) closeMenu(); }}
      >
        <div className="corp-menu-panel">
          <div className="corp-menu-top">
            <div>
              <p className="corp-menu-brand">Tarispace</p>
              <h2 id="site-navigation-title"><span className="corp-menu-desktop-title">Navigation</span><span className="corp-menu-mobile-title">Explore Tarispace</span></h2>
            </div>
            <button type="button" ref={closeRef} className="corp-menu-close" aria-label="Close navigation menu" onClick={closeMenu}>
              <X size={24} strokeWidth={1.8} aria-hidden="true"/>
            </button>
          </div>
          <nav aria-label="Site menu">
            <ul className="corp-menu-links">
              {navigation.map((item, index) => {
                const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href + "/"));
                return <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} onClick={closeMenu}>
                    <span className="corp-menu-number" aria-hidden="true">0{index + 1}</span>
                    <span>{item.label}</span>
                    <span className="corp-menu-link-arrow" aria-hidden="true"><ArrowUpRight className="corp-menu-desktop-arrow" size={21} strokeWidth={1.8}/><ArrowRight className="corp-menu-mobile-arrow" size={20} strokeWidth={1.8}/></span>
                  </Link>
                </li>;
              })}
            </ul>
          </nav>
          <div className="corp-menu-bottom">
            <p>Have a project in mind?</p>
            <Link href="/contact#contact-form" className="corp-button corp-button-gold" onClick={closeMenu}>
              Start a Project <ArrowRight size={19} aria-hidden="true"/>
            </Link>
            <small>Tarispace Digital Solutions Ltd</small>
          </div>
        </div>
      </dialog>
    </div>
  );
}
