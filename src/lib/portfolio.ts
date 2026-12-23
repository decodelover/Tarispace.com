import "server-only";
import { getPublicPageValues } from "@/lib/data/website-content";
import { createPageTranslator } from "@/lib/website-content";
import { getPublishedCaseStudies, getPublishedSolutions } from "@/lib/data/public-content";

export type PortfolioEntry={id:string;name:string;category:string;summary:string;description:string;features:string[];url?:string;source?:string;status:string;image?:string;theme:"purple"|"luxury"|"blue"|"gold"};

/* These are public projects maintained in the company's linked GitHub account.
   Development projects are not represented as client engagements or completed deployments. */
const publicProjects:PortfolioEntry[]=[
 {id:"buildmyportfolio",name:"BuildMyPortfolio",category:"Web applications",summary:"An AI-assisted portfolio-building platform for developers and tech professionals.",description:"A web platform designed to help users create professional multi-page portfolio websites, with an AI-supported building workflow.",features:["AI website builder","Portfolio editor","Responsive templates"],url:"https://buildmyportfolio.vercel.app/",source:"https://github.com/decodelover/BuildMyPortfolio",status:"Public preview",theme:"purple"},
 {id:"asteria-lux",name:"Asteria Luxury House",category:"E-commerce",summary:"A digital luxury storefront project with a customer catalogue and commerce workflows.",description:"The public development project includes a customer storefront, search and category filtering, account flows, cart and administration foundations. The public storefront preview is available; the catalogue is currently unpopulated and payment and operational workflows depend on configuration.",features:["Product catalogue","Shopping cart","Store administration"],url:"https://asteria-lux.vercel.app/",source:"https://github.com/decodelover/asteria-lux",status:"Public preview",theme:"luxury"},
 {id:"ai-hustle",name:"AI Hustle Co-Pilot",category:"AI & mobile",summary:"A cross-platform development project for freelancer workflows and AI-assisted documents.",description:"A Flutter application project exploring AI-assisted proposals, project workspaces and document creation. It includes a backend integration foundation and documented development features; it is not presented as a released commercial product.",features:["Flutter application","AI-assisted documents","Project workspaces"],source:"https://github.com/decodelover/Ai-Hustle-Co-Pilot",status:"Development project",theme:"blue"},
];

function publicUrl(raw:string|null|undefined){if(!raw)return undefined;try{const url=new URL(raw);return url.protocol==="https:"?url.toString():undefined;}catch{return undefined}}
function publicCover(raw:string|null|undefined){if(!raw)return undefined;if(raw.startsWith("/")&&!raw.startsWith("//"))return raw;const u=publicUrl(raw);if(!u)return undefined;try{return process.env.NEXT_PUBLIC_SUPABASE_URL && new URL(u).origin===new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin?u:undefined}catch{return undefined}}

export async function getPortfolioEntries():Promise<PortfolioEntry[]>{
 const [cases,solutions,values]=await Promise.all([getPublishedCaseStudies(),getPublishedSolutions(),getPublicPageValues("portfolio")]);
 const c=createPageTranslator("portfolio",values);
 const records:PortfolioEntry[]=[
  ...cases.data.map(x=>({id:"case-"+x.id,name:x.title,category:"Project work",summary:x.summary,description:[x.business_challenge,x.solution_delivered,x.verified_results].filter(Boolean).join("\n\n")||x.summary,features:[],status:"Published case study",image:publicCover(x.cover_image)??(x.cover_image?.startsWith("images/")?"/api/content-image/case/"+x.id:undefined),theme:"gold" as const})),
  ...solutions.data.map(x=>({id:"solution-"+x.id,name:x.title,category:"Software products",summary:x.summary,description:x.description,features:[],status:"Published product",url:publicUrl(x.product_url),image:publicCover(x.thumbnail)??(x.thumbnail?.startsWith("images/")?"/api/content-image/solution/"+x.id:undefined),theme:"gold" as const})),
 ];
 const names=new Set(records.map(x=>x.name.toLowerCase().trim()));
 const starter=publicProjects.filter(x=>c.get("project_"+x.id+"_visible")!=="hide").map(x=>{
  const prefix="project_"+x.id+"_";
  return {...x,name:c.get(prefix+"name"),category:c.get(prefix+"category"),summary:c.get(prefix+"summary"),description:c.get(prefix+"description"),status:c.get(prefix+"status"),features:x.features.map((_,i)=>c.get(prefix+"feature"+i)),url:publicUrl(c.get(prefix+"url")),source:publicUrl(c.get(prefix+"source")),image:c.imageById(prefix+"image")||undefined};
 });
 return [...records,...starter.filter(x=>!names.has(x.name.toLowerCase()))];
}
