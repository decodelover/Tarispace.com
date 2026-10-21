import type { MetadataRoute } from "next";
import { getPublishedArticles, getPublishedServices } from "@/lib/data/public-content";

export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const baseUrl=(process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000").replace(/\/$/,"");
 const [services,articles]=await Promise.all([getPublishedServices(),getPublishedArticles()]);
 const routes=["","/about","/services",...(services.error?[]:services.data.map(x=>`/services/${x.slug}`)),"/solutions","/case-studies","/industries","/insights",...(articles.error?[]:articles.data.map(x=>`/insights/${x.slug}`)),"/careers","/contact","/privacy","/terms"];
 return routes.map(route=>{const detail=route.includes("/services/")||route.includes("/insights/");return {url:`${baseUrl}${route}`,changeFrequency:detail?"monthly":"weekly",priority:route===""?1:(detail?0.7:0.8)}});
}
