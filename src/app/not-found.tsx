import Link from "next/link";
import { Container } from "@/components/container";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return <section className="grid min-h-[70svh] place-items-center bg-milk pt-32 pb-20"><Container><div className="mx-auto max-w-2xl text-center"><p className="eyebrow">404 · Page not found</p><h1 className="text-balance mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">The page you requested is not available.</h1><p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted-foreground">The address may be incorrect, or the content may have been unpublished. Return to the website to continue.</p><Link href="/" className={`${buttonVariants({ size: "lg" })} mt-8`}>Return to home</Link></div></Container></section>;
}
