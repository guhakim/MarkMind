import type { MetadataRoute } from "next"
import { BLOG_POSTS } from "@/lib/blog-posts"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/guide", "/blog", "/faq", "/terms", "/privacy"]
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...BLOG_POSTS.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.date })),
  ]
}
