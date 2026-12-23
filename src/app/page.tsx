import type { Metadata } from "next";
import { getPublicPageValues } from "@/lib/data/website-content";
import { createPageTranslator } from "@/lib/website-content";
import { PublicMotion } from "@/components/public-motion";
import { Suspense } from "react";
import { WebsiteImage as Image } from "@/components/website-image";
import { CorporateHero, CorporateCta, Facts, FocusPills, ImageCapabilities, Kicker, SectionTitle, Wrap, ButtonLink } from "@/components/corporate-ui";
import { PortfolioGrid } from "@/components/portfolio-catalogue";
import { getPortfolioEntries } from "@/lib/portfolio";

export async function generateMetadata():Promise<Metadata>{const c=createPageTranslator("home",await getPublicPageValues("home"));return {title:{absolute:c.get("seo_title")},description:c.get("seo_description")};}
async function SelectedWork(){const entries=await getPortfolioEntries();return <PortfolioGrid entries={entries} compact/>}
export default async function Home(){
 const {text,image}=createPageTranslator("home",await getPublicPageValues("home"));


 return <div className="corp-page"><PublicMotion/>
  <CorporateHero home kicker={text("TARISPACE DIGITAL SOLUTIONS LTD")} title={<>{text("Technology built to help")}<br className="hidden sm:block"/> <span className="corp-gold">{text("Businesses Move Forward.")}</span></>}>
   <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr]">
    <div className="max-w-2xl text-[clamp(1rem,1.5vw,1.2rem)] leading-7">
      <p className="font-medium mb-2">{text("Who we are")}</p>
      <p>{text("Tarispace is a Nigerian technology company building software, digital platforms and intelligent solutions for businesses and organisations.")}</p>
      <p className="mt-3">{text("We bring together engineering, design and automation to turn business ideas into useful, dependable products. From a new website to a complex operational system, we build around the work that matters.")}</p>
    </div>
    <div className="lg:justify-self-end"><ButtonLink href="/about">{text("Learn More")}</ButtonLink></div>
   </div>
  </CorporateHero>
  <Facts items={[[text("5"),text("Connected capability areas")],[text("6"),text("Core technology services")],[text("Nigeria"),text("Locally rooted")],[text("End-to-End"),text("Design to delivery")]]}/>
  <section className="corp-section corp-dark"><Wrap><div><div className="corp-thesis"><Kicker light>{text("OUR BELIEF")}</Kicker><blockquote>{text("Technology creates real value when it solves a clear business problem, makes work simpler and gives organisations the confidence to grow.")}</blockquote><p>{text("Tarispace exists to put that belief into practice. We develop digital products with a focus on purpose, sound engineering and the people who depend on them.")}</p></div></div></Wrap></section>
  <section className="corp-section corp-overlay"><Image src={image("/images/hero-company.png")} alt="" fill sizes="100vw"/><Wrap className="corp-row"><div><Kicker light>{text("OUR RESPONSE")}</Kicker><h2>{text("Ideas Into Working Systems.")}</h2></div><div><p>{text("We connect software development, digital product design and responsible automation in one delivery process. The starting point is always the business need: what must improve, who will use the solution and how it will operate.")}</p><p>{text("Every project is scoped around these decisions, with a clear plan for design, development, testing and release.")}</p></div></Wrap></section>
  <section id="main-section" className="corp-section"><Wrap><div><SectionTitle kicker={text("CAPABILITIES")} title={text("What We Do")} center/></div><ImageCapabilities/></Wrap></section>
  <section className="corp-section corp-dark"><Wrap><div><div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-end mb-12"><SectionTitle kicker={text("OUR WORK")} title={text("Websites & Digital Platforms")}/><p className="max-w-md mb-12">{text("Explore selected public software projects and published work from the Tarispace development portfolio.")}</p></div></div><Suspense fallback={<p>{text("Loading selected projects…")}</p>}><SelectedWork/></Suspense><div className="mt-10 text-center"><ButtonLink href="/portfolio" kind="gold">{text("Explore Full Portfolio")}</ButtonLink></div></Wrap></section>
  <section className="corp-section"><Wrap><div><SectionTitle kicker={text("OUR EXPERTISE")} title={text("Connected Technology Capabilities")} description={text("From a customer-facing website to an integrated business system, our services work together around your goals.")} center/><FocusPills/><div className="mt-10 text-center"><ButtonLink href="/services" kind="outline">{text("See How We Work")}</ButtonLink></div></div></Wrap></section>
  <CorporateCta title={text("Ready to Move Your Business Forward?")} description={text("Whether you are planning a new product, improving an existing platform or automating a business workflow, let’s discuss the right solution.")}/>
 </div>
}
