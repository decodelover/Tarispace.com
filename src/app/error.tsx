"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Report only the opaque framework digest; never log inquiry or CMS payloads.
    if (error.digest) console.error("Application error", { digest: error.digest });
  }, [error.digest]);

  return <section className="grid min-h-[70svh] place-items-center bg-milk px-5 pt-32 pb-20"><div className="max-w-xl text-center"><p className="eyebrow">Temporary problem</p><h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em]">This page could not be completed.</h1><p className="mt-5 text-base leading-7 text-muted-foreground">No success has been assumed. You can safely try the page again.</p><Button type="button" size="lg" className="mt-8" onClick={reset}>Try again</Button></div></section>;
}
