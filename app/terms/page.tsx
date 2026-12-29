import type { Metadata } from "next"
import Link from "next/link"
import { DocsShell } from "@/components/docs-shell"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "이용약관 · MarkMind",
  description: "MarkMind를 이용할 때 지켜야 할 것과 서비스가 약속하는 것을 안내합니다.",
}

export default function TermsPage() {
  return (
    <DocsShell>
      <article className="doc">
        <span className="kicker">약관 및 정책</span>
        <h1>이용약관</h1>
        <p className="lead">시행일: 2026년 12월 29일</p>

        <h2>1. 서비스 소개</h2>
        <p>
          MarkMind(이하 &lsquo;서비스&rsquo;)는 인터넷 주소를 저장하면 제목·설명·카테고리·태그를 자동으로 채워 정리해 주는
          북마크 서비스입니다. 구글 계정으로 로그인하면 이 약관에 동의한 것으로 봅니다.
        </p>

        <h2>2. 이용 요금과 광고</h2>
        <p>서비스는 무료이며, 화면에 광고가 나올 수 있습니다.</p>

        <h2>3. 이용자가 지켜야 할 것</h2>
        <ul>
          <li>다른 사람의 계정을 허락 없이 쓰지 않습니다.</li>
          <li>법을 어기거나 다른 사람에게 해를 주는 주소를 공유 링크로 퍼뜨리지 않습니다.</li>
          <li>자동 프로그램 등으로 서비스에 지나친 부담을 주지 않습니다.</li>
        </ul>
        <p>이를 어기면 공유 링크를 지우거나 이용을 제한할 수 있습니다.</p>

        <h2>4. 자동 분석 결과</h2>
        <p>
          제목·설명·카테고리·태그·번역은 자동으로 만들어져 틀릴 수 있습니다. 중요한 내용은 원래 페이지에서 확인해 주세요.
          결과는 편집 버튼으로 고칠 수 있습니다.
        </p>

        <h2>5. 저장한 내용과 다른 사이트</h2>
        <p>
          이용자가 저장한 북마크 목록과 직접 쓴 설명은 이용자의 것입니다. 저장한 페이지의 글과 그림에 대한 권리는 그 사이트에
          있으며, 연결된 다른 사이트의 내용은 서비스가 책임지지 않습니다.
        </p>

        <h2>6. 서비스의 변경과 중단</h2>
        <p>
          점검이나 외부 서비스 문제로 서비스가 잠시 멈출 수 있습니다. 서비스를 끝내게 되면 사이트에 미리 알립니다. 무료
          서비스이므로 고의나 큰 잘못이 없는 한, 법이 허용하는 범위에서 데이터 손실 등에 대한 책임을 지지 않습니다. 중요한
          주소는 따로 보관해 주세요.
        </p>

        <h2>7. 그만두기</h2>
        <p>
          언제든 이용을 그만둘 수 있습니다. 계정과 데이터를 지우려면{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>로 요청해 주세요. 개인정보를 다루는 방법은{" "}
          <Link href="/privacy">개인정보처리방침</Link>에 있습니다.
        </p>

        <h2>8. 약관 변경과 적용 법</h2>
        <p>약관이 바뀌면 시행 전에 이 페이지에서 알립니다. 이 약관에는 대한민국 법이 적용됩니다.</p>
      </article>
    </DocsShell>
  )
}
