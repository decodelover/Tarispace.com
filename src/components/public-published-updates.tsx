import { getPublishedArticles, getActiveCareerOpenings } from "@/lib/data/public-content";
import { sanitizeRichText } from "@/lib/security/rich-text";
import { SectionTitle, Wrap, ButtonLink } from "@/components/corporate-ui";

export async function PublishedCompanyNews(){
  const {data}=await getPublishedArticles();
  if(!data.length)return null;
  return <section id="news" className="corp-section corp-light"><Wrap><SectionTitle kicker="COMPANY UPDATES" title="Insights & news."/><div className="grid gap-5">{data.map(item=><details key={item.id} className="corp-card"><summary className="cursor-pointer"><h3>{item.title}</h3><p className="corp-muted mt-2">{item.excerpt}</p></summary><div className="mt-5 whitespace-normal leading-7 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6" dangerouslySetInnerHTML={{__html:sanitizeRichText(item.content)}}/></details>)}</div></Wrap></section>;
}
export async function PublishedVacancies(){
  const {data}=await getActiveCareerOpenings();
  if(!data.length)return null;
  return <section id="careers" className="corp-section corp-light"><Wrap><SectionTitle kicker="CAREERS" title="Work with Tarispace."/><div className="grid gap-5 md:grid-cols-2">{data.map(item=><article className="corp-card" key={item.id}><h3>{item.title}</h3><p className="corp-muted">{item.department} · {item.location} · {item.employment_type.replaceAll("_"," ")}</p><p className="whitespace-pre-line">{item.description}</p><ButtonLink href="#contact-form" kind="outline">Contact us about this role</ButtonLink></article>)}</div></Wrap></section>;
}
