import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { getApprovedPublicSettings } from "@/lib/data/public-content";
import { telephoneHref } from "@/lib/site-settings";

const socialLabels = { linkedin: "LinkedIn", instagram: "Instagram", facebook: "Facebook", x: "X" } as const;

export async function ApprovedContactDetails() {
  const { data } = await getApprovedPublicSettings();
  const socialLinks = (Object.keys(socialLabels) as (keyof typeof socialLabels)[]).flatMap((key) => {
    const href = data[key];
    return href ? [{ label: socialLabels[key], href }] : [];
  });
  const hasDirectContact = Boolean(data.email || data.phone || data.address || data.website || socialLinks.length);

  if (!hasDirectContact) return <div className="flex gap-4"><Mail className="mt-1 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><div><h2 className="text-sm font-semibold">Send an inquiry</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">Use the form on this page to contact Tarispace about a project, partnership, or business need.</p></div></div>;

  return <div className="space-y-5" aria-label="Approved company contact details">
    {data.email ? <ContactLink icon={Mail} label="Email" href={`mailto:${data.email}`} value={data.email} /> : null}
    {data.phone ? <ContactLink icon={Phone} label="Telephone" href={telephoneHref(data.phone)} value={data.phone} /> : null}
    {data.address ? <div className="flex gap-4"><MapPin className="mt-1 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><div><h2 className="text-sm font-semibold">Business address</h2><p className="mt-1 whitespace-pre-line text-sm leading-6 text-muted-foreground">{data.address}</p></div></div> : null}
    {data.website ? <ContactLink icon={ExternalLink} label="Website" href={data.website} value={new URL(data.website).hostname} external /> : null}
    {socialLinks.length ? <div><h2 className="text-sm font-semibold">Official social profiles</h2><div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">{socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-gold-dark underline decoration-gold/40 underline-offset-4 hover:decoration-gold">{link.label}<span className="sr-only"> (opens in a new tab)</span></a>)}</div></div> : null}
  </div>;
}

export async function ApprovedFooterContact() {
  const { data } = await getApprovedPublicSettings();
  if (!data.email && !data.phone) return <p className="max-w-xs text-sm leading-6 text-muted-foreground">Use the contact page to send a business or project inquiry.</p>;
  return <div className="space-y-2 text-sm leading-6">{data.email ? <a className="block text-muted-foreground hover:text-gold-dark" href={`mailto:${data.email}`}>{data.email}</a> : null}{data.phone ? <a className="block text-muted-foreground hover:text-gold-dark" href={telephoneHref(data.phone)}>{data.phone}</a> : null}</div>;
}

function ContactLink({ icon: Icon, label, href, value, external = false }: { icon: typeof Mail; label: string; href: string; value: string; external?: boolean }) {
  return <div className="flex gap-4"><Icon className="mt-1 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><div><h2 className="text-sm font-semibold">{label}</h2><a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="mt-1 inline-block break-all text-sm leading-6 text-muted-foreground underline decoration-foreground/25 underline-offset-4 hover:text-gold-dark hover:decoration-gold">{value}{external ? <span className="sr-only"> (opens in a new tab)</span> : null}</a></div></div>;
}
