"use client"

import { memo, useEffect, useRef } from "react"

// 랜딩·로그인 페이지의 Kakao AdFit 광고: 문의 폼 아래 300x250 4개를 가로 한 줄로 (좁으면 2개씩, 휴대폰은 세로로).
// 애드핏은 한 페이지에 광고단위를 4개까지만 내보내서(넘치면 "페이지 당 4개만 가능" 경고와 함께 무시),
// 예전에 있던 양옆 160x600 광고 2개는 뺐다. 광고단위는 AdFit 대시보드의 매체 "markmind"에 등록되어 있다.
const BOTTOM_UNITS = [
  "DAN-vxI1n048QcoPw6h2",
  "DAN-JEeQPXyKXlX6QHan",
  "DAN-hQLIHGv61eCDJN2I",
  "DAN-Ernj8rGfaQOTpH9y",
]

function AdFitIns({ unit, width, height }: { unit: string; width: number; height: number }) {
  return (
    <ins
      className="kakao_ad_area"
      style={{ display: "none" }}
      data-ad-unit={unit}
      data-ad-width={String(width)}
      data-ad-height={String(height)}
    />
  )
}

// ba.min.js는 로드될 때 그 시점의 ins.kakao_ad_area를 모두 찾아 채운다. 랜딩이 다시 마운트되면(로그아웃 등)
// 새 자리를 채우도록 마운트마다 스크립트를 다시 넣는다. 스크립트가 ins를 직접 고치므로 memo로 묶어
// React가 다시 그리지 않게 한다. 스크립트 주소를 바꾸면 proxy.ts의 CSP도 함께 바꿔야 한다.
export const AdFitAds = memo(function AdFitAds() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://t1.kakaocdn.net/kas/static/ba.min.js"
    script.async = true
    ref.current?.appendChild(script)
    return () => script.remove()
  }, [])

  return (
    <div ref={ref} className="px-6 pb-16">
      {/* 넓은 화면에선 한 줄에 4개(300x4 + 간격 20x3 = 1260px), 그보다 좁으면 3+1로 어긋나지 않게 2개씩, 휴대폰에선 세로로 쌓인다. */}
      <div className="max-w-[620px] min-[1308px]:max-w-[1260px] mx-auto flex flex-wrap justify-center items-start gap-5">
        {BOTTOM_UNITS.map((unit) => (
          <AdFitIns key={unit} unit={unit} width={300} height={250} />
        ))}
      </div>
    </div>
  )
})

// 사용 가이드 · 블로그 · 자주 묻는 질문 페이지 맨 아래 광고 줄: 300x250 4개를 가운데 정렬로 나란히.
// 넓은 화면에선 한 줄에 4개, 좁아지면 2개씩, 휴대폰에선 세로로 쌓인다.
// 광고가 오지 않은 ins는 AdFit이 display:none으로 두므로 자리를 차지하지 않고, 채워진 광고끼리 모인다.
export const AdFitBottomRow = memo(function AdFitBottomRow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://t1.kakaocdn.net/kas/static/ba.min.js"
    script.async = true
    ref.current?.appendChild(script)
    return () => script.remove()
  }, [])

  return (
    <div ref={ref} aria-label="광고" className="px-4 sm:px-6 pb-12">
      <div className="max-w-[620px] min-[1308px]:max-w-[1260px] mx-auto flex flex-wrap justify-center items-start gap-5">
        {BOTTOM_UNITS.map((unit) => (
          <AdFitIns key={unit} unit={unit} width={300} height={250} />
        ))}
      </div>
    </div>
  )
})
