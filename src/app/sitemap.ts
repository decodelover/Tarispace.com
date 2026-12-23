import type { MetadataRoute } from "next";
import { getPublishedServices } from "@/lib/data/public-content";
import { getOfficialSiteUrl, isIndexingEnabled } from "@/lib/metadata";
import { serviceDetails } from "@/lib/content";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const siteUrl=getOfficialSiteUrl();if(!siteUrl||!isIndexingEnabled())return [];
 const base=siteUrl.toString().replace(/\/$/,"");
 const services=await getPublishedServices();
 const slugs=new Set([...serviceDetails.map(x=>x.slug),...services.data.map(x=>x.slug)]);
 const routes=["","/about","/services","/portfolio","/contact",...Array.from(slugs).map(slug=>"/services/"+slug)];
 return routes.map(route=>({url:base+route,changeFrequency:route.startsWith("/services/")?"monthly":"weekly",priority:route===""?1:route.startsWith("/services/")?0.7:0.8}));
}
