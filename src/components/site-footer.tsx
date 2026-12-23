import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/container";
import { ApprovedFooterContact } from "@/components/approved-contact";
import { CopyrightYear } from "@/components/copyright-year";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";

const footerNavigation = [
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Solutions", "/solutions"],
  ["Industries", "/industries"],
  ["Insights", "/insights"],
  ["Project Work", "/case-studies"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 bg-milk">
      <Container className="py-14 sm:py-16">
        <div className="h-px w-14 bg-gold" aria-hidden="true" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Logo stacked />
            <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
              Tarispace Digital Solutions Ltd is a Nigerian technology company specialising in software development, product design and digital solutions.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-3">
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {footerNavigation.map(([label, href]) => (
                <li key={label}>
                  <Link className="text-sm text-muted-foreground underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-gold-dark hover:decoration-gold" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5">New business</p>
            <Suspense fallback={<p className="text-sm text-muted-foreground">Loading contact details…</p>}><ApprovedFooterContact /></Suspense>
            <Link href="/contact" className={`${buttonVariants({ variant: "link" })} mt-5`}>
              Contact Tarispace
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-foreground/10 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Suspense fallback="2026"><CopyrightYear /></Suspense> Tarispace Digital Solutions Ltd. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-gold-dark hover:decoration-gold">Privacy Policy</Link>
            <Link href="/terms" className="underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-gold-dark hover:decoration-gold">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
