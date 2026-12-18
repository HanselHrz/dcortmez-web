import type {MetadataRoute} from "next"
import {origen} from "../shared/seo"
export const dynamic="force-static"
export default function sitemap():MetadataRoute.Sitemap{
  return origen?[{url:origen+"/"}]:[]
}
