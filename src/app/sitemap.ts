import type { MetadataRoute } from "next";
import { getPublishedArticles, getPublishedServices, getPublishedSolutions } from "@/lib/data/public-content";
import { getOfficialSiteUrl, isIndexingEnabled } from "@/lib/metadata";

export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const siteUrl=getOfficialSiteUrl();
 if(!siteUrl||!isIndexingEnabled())return [];
 const baseUrl=siteUrl.toString().replace(/\/$/,"");
 const [services,solutions,articles]=await Promise.all([getPublishedServices(),getPublishedSolutions(),getPublishedArticles()]);
 const routes=["","/about","/services",...(services.error?[]:services.data.map(x=>`/services/${x.slug}`)),"/solutions",...(solutions.error?[]:solutions.data.map(x=>`/solutions/${x.slug}`)),"/case-studies","/industries","/insights",...(articles.error?[]:articles.data.map(x=>`/insights/${x.slug}`)),"/careers","/contact"];
 return routes.map(route=>{const detail=route.includes("/services/")||route.includes("/insights/");return {url:`${baseUrl}${route}`,changeFrequency:detail?"monthly":"weekly",priority:route===""?1:(detail?0.7:0.8)}});
}
