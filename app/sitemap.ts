import type { MetadataRoute } from "next";
const routes=["","/services","/about","/work","/clients","/pricing","/blog","/contact"];
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000";return routes.map((route)=>({url:new URL(route,base).toString(),lastModified:new Date(),changeFrequency:"monthly",priority:route===""?1:0.7}));}
