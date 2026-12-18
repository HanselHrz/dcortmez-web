import type {MetadataRoute} from "next"
import {origen} from "../shared/seo"
export const dynamic="force-static"
export default function robots():MetadataRoute.Robots{
  return origen ? {rules:{userAgent:"*",allow:"/",disallow:"/api/"},sitemap:origen+"/sitemap.xml"}
    : {rules:{userAgent:"*",disallow:"/"}}
}
