import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { InviteAcceptance } from "@/components/admin/invite-acceptance";
import { Container } from "@/components/container";
export const metadata:Metadata={title:"Accept administrator invitation",robots:{index:false,follow:false}};
export default function AcceptInvitePage(){return <section className="min-h-svh bg-milk pt-32 pb-16"><Container><div className="mx-auto max-w-md rounded-xl border border-foreground/10 bg-white p-7 shadow-[0_18px_55px_rgba(62,55,33,0.08)] sm:p-9"><span className="grid size-12 place-items-center rounded-full bg-gold/15 text-gold-dark"><KeyRound className="size-5"/></span><p className="eyebrow mt-7">Invitation</p><h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">Secure your account</h1><InviteAcceptance/></div></Container></section>}
