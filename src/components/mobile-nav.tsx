"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { navigation } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="grid size-11 place-items-center rounded-md border border-foreground/15 bg-white text-foreground transition-[background-color,border-color,color] duration-200 hover:border-gold/60 hover:bg-milk hover:text-gold-dark"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-white" id="mobile-navigation">
          <div className="flex h-[4.75rem] items-center justify-between border-b border-foreground/10 px-5 sm:h-20 sm:px-8">
            <Logo />
            <button
              type="button"
              ref={closeButtonRef}
              aria-label="Close navigation menu"
              className="grid size-11 place-items-center rounded-md border border-foreground/15 transition-[background-color,border-color,color] duration-200 hover:border-gold/60 hover:bg-milk hover:text-gold-dark"
              onClick={() => setOpen(false)}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="flex h-[calc(100%-5rem)] flex-col px-5 py-8 sm:px-8">
            <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
              {navigation.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group -mx-3 flex items-center justify-between rounded-md px-3 py-4 text-lg font-semibold tracking-[-0.025em] transition-[background-color,color] duration-200 hover:bg-milk hover:text-gold-dark"
                  >
                    {item.label}
                    <span className="text-xs font-bold text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5">0{index + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: "xl" }), "mt-auto w-full")}
            >
              Start a Project
              <ArrowRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
