"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/i18n"

// 첫 화면(랜딩) 헤더·푸터에 넣는 안내 메뉴. 화면 언어에 맞춰 이름이 바뀐다.
const NAV = [
  { href: "/guide", key: "nav.guide" },
  { href: "/blog", key: "nav.blog" },
  { href: "/faq", key: "nav.faq" },
]
const LEGAL = [
  { href: "/terms", key: "nav.terms" },
  { href: "/privacy", key: "nav.privacy" },
]

export function DocsNav({ className = "", size = "md", legal = false }: {
  className?: string
  size?: "sm" | "md"
  legal?: boolean   // 이용약관·개인정보처리방침 링크도 함께 (푸터용)
}) {
  const { t } = useLanguage()
  const text = size === "sm" ? "text-xs" : "text-sm"
  return (
    <nav aria-label={t("nav.label")} className={`items-center gap-1 ${className}`}>
      {(legal ? [...NAV, ...LEGAL] : NAV).map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className={`whitespace-nowrap px-2.5 py-1.5 rounded-full ${text} text-muted-foreground hover:text-foreground transition-colors`}
        >
          {t(item.key)}
        </Link>
      ))}
    </nav>
  )
}
