import { Suspense } from "react";
import Image from "next/image";
import { CorporateHero, CorporateCta, Facts, FocusPills, ImageCapabilities, Kicker, SectionTitle, Wrap, ButtonLink } from "@/components/corporate-ui";
import { MotionReveal } from "@/components/motion-reveal";
import { PortfolioGrid } from "@/components/portfolio-catalogue";
import { getPortfolioEntries } from "@/lib/portfolio";

async function SelectedWork(){const entries=await getPortfolioEntries();return <PortfolioGrid entries={entries} compact/>}
export default function Home(){
 return <div className="corp-page">
  <CorporateHero home kicker="TARISPACE DIGITAL SOLUTIONS LTD" title={<>Technology built to help<br className="hidden sm:block"/> <span className="corp-gold">Businesses Move Forward.</span></>}>
   <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr]">
    <div className="max-w-2xl text-[clamp(1rem,1.5vw,1.2rem)] leading-7">
      <p className="font-medium mb-2">Who we are</p>
      <p>Tarispace is a Nigerian technology company building software, digital platforms and intelligent solutions for businesses and organisations.</p>
      <p className="mt-3">We bring together engineering, design and automation to turn business ideas into useful, dependable products. From a new website to a complex operational system, we build around the work that matters.</p>
    </div>
    <div className="lg:justify-self-end"><ButtonLink href="/about">Learn More</ButtonLink></div>
   </div>
  </CorporateHero>
  <Facts items={[["5","Connected capability areas"],["6","Core technology services"],["Nigeria","Locally rooted"],["End-to-End","Design to delivery"]]}/>
  <section className="corp-section corp-dark"><Wrap><MotionReveal><div className="corp-thesis"><Kicker light>OUR BELIEF</Kicker><blockquote>Technology creates real value when it solves a clear business problem, makes work simpler and gives organisations the confidence to grow.</blockquote><p>Tarispace exists to put that belief into practice. We develop digital products with a focus on purpose, sound engineering and the people who depend on them.</p></div></MotionReveal></Wrap></section>
  <section className="corp-section corp-overlay"><Image src="/images/hero-company.png" alt="" fill sizes="100vw"/><Wrap className="corp-row"><MotionReveal><Kicker light>OUR RESPONSE</Kicker><h2>Ideas Into Working Systems.</h2></MotionReveal><MotionReveal><p>We connect software development, digital product design and responsible automation in one delivery process. The starting point is always the business need: what must improve, who will use the solution and how it will operate.</p><p>Every project is scoped around these decisions, with a clear plan for design, development, testing and release.</p></MotionReveal></Wrap></section>
  <section id="main-section" className="corp-section"><Wrap><MotionReveal><SectionTitle kicker="CAPABILITIES" title="What We Do" center/></MotionReveal><ImageCapabilities/></Wrap></section>
  <section className="corp-section corp-dark"><Wrap><MotionReveal><div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-end mb-12"><SectionTitle kicker="OUR WORK" title="Websites & Digital Platforms"/><p className="max-w-md mb-12">Explore selected public software projects and published work from the Tarispace development portfolio.</p></div></MotionReveal><Suspense fallback={<p>Loading selected projects…</p>}><SelectedWork/></Suspense><div className="mt-10 text-center"><ButtonLink href="/portfolio" kind="gold">Explore Full Portfolio</ButtonLink></div></Wrap></section>
  <section className="corp-section"><Wrap><MotionReveal><SectionTitle kicker="OUR EXPERTISE" title="Connected Technology Capabilities" description="From a customer-facing website to an integrated business system, our services work together around your goals." center/><FocusPills/><div className="mt-10 text-center"><ButtonLink href="/services" kind="outline">See How We Work</ButtonLink></div></MotionReveal></Wrap></section>
  <CorporateCta title="Ready to Move Your Business Forward?" description="Whether you are planning a new product, improving an existing platform or automating a business workflow, let’s discuss the right solution."/>
 </div>
}
