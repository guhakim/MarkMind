import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    // /s/(공유 모음)는 막지 않는다 — 막으면 로봇이 그 페이지의 noindex 표시를 읽지 못한다
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/share"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
