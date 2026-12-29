import type { Metadata } from "next"
import { DocsShell } from "@/components/docs-shell"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "개인정보처리방침 · MarkMind",
  description: "MarkMind가 어떤 개인정보를 왜 모으고, 어디에 보관하며, 어떻게 지울 수 있는지 안내합니다.",
}

// 코드가 실제로 하는 일과 맞춰 둔 내용이다. 저장하는 정보나 외부 서비스가 바뀌면 여기도 함께 고친다.
export default function PrivacyPage() {
  return (
    <DocsShell>
      <article className="doc">
        <span className="kicker">약관 및 정책</span>
        <h1>개인정보처리방침</h1>
        <p className="lead">시행일: 2026년 12월 29일</p>
        <p>
          MarkMind(이하 &lsquo;서비스&rsquo;)는 북마크 정리에 필요한 정보만 모읍니다. 어떤 정보를 왜 모으고, 어떻게 지울 수
          있는지 아래에 적었습니다.
        </p>

        <h2>1. 모으는 정보와 이유</h2>
        <ul>
          <li><strong>구글 계정 정보</strong>(이름, 이메일, 프로필 사진, 계정 식별값): 로그인과 본인 확인</li>
          <li>
            <strong>저장한 북마크</strong>(주소, 제목, 설명, 카테고리, 태그, 대표 이미지 주소, 저장·방문·확인 시각): 북마크
            보관과 검색
          </li>
          <li><strong>알림 정보</strong>(브라우저 알림 구독값, 알림 권한을 허용한 경우만): 페이지 변경 알림 전송</li>
          <li><strong>AI 사용 횟수</strong>(날짜별 횟수): 하루 사용 한도 관리</li>
          <li><strong>문의 내용</strong>(이름, 이메일, 문의 글, 문의한 경우만): 답변</li>
          <li><strong>방문 기록</strong>(본 페이지, 브라우저·기기 종류, 대략적인 지역 등): 이용 통계와 광고</li>
        </ul>
        <p>구글 비밀번호는 서비스에 전달되지 않으며, 신용카드 정보는 받지 않습니다.</p>

        <h2>2. 보관 기간과 삭제</h2>
        <ul>
          <li>북마크는 직접 지울 때까지 보관하고, 지우면 서비스의 데이터베이스에서 삭제합니다.</li>
          <li>계정 정보는 탈퇴를 요청할 때까지 보관합니다.</li>
          <li>공유 링크는 &lsquo;공유 중지&rsquo;를 누르면 삭제합니다.</li>
          <li>법에서 보관하도록 정한 정보가 있으면 그 기간 동안만 따로 보관합니다.</li>
        </ul>
        <p>
          계정과 모든 데이터를 지우고 싶으면 로그인에 쓴 이메일로 <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>에
          요청해 주세요. 본인 확인 후 삭제합니다.
        </p>

        <h2>3. 함께 쓰는 외부 서비스</h2>
        <p>서비스를 운영하려고 아래 회사의 서비스를 씁니다. 이 과정에서 정보가 해외 서버에서 처리될 수 있습니다.</p>
        <ul>
          <li><strong>Google Firebase</strong>: 로그인, 북마크 보관</li>
          <li><strong>Vercel</strong>: 사이트 운영, 방문 통계</li>
          <li>
            <strong>Anthropic(Claude), Google(Gemini)</strong>: 저장한 페이지의 주소·제목·본문 일부와 설명을 보내 요약, 분류,
            번역에 쓸 수 있습니다. 이름과 이메일은 보내지 않습니다. Google은 받은 글을 자사 서비스 개선에 쓸 수 있습니다.
          </li>
          <li><strong>Web3Forms</strong>: 문의 내용 전달</li>
          <li><strong>브라우저 회사의 알림 서버</strong>(Google, Mozilla, Apple, Microsoft): 알림 전달</li>
          <li><strong>Google, icon.horse, 저장한 사이트</strong>: 북마크 카드에 아이콘과 대표 이미지 표시</li>
        </ul>
        <p>법에 따라 요구받은 경우를 빼면, 위에 적은 곳 말고 다른 곳에 개인정보를 제공하지 않습니다.</p>

        <h2>4. 공유 링크</h2>
        <p>
          공유 링크를 만들면 링크를 아는 사람은 누구나 로그인 없이 그 모음의 제목·주소·설명·카테고리·태그·썸네일과 만든
          사람의 구글 계정 이름을 볼 수 있습니다. 만들지 않으면 북마크는 공개되지 않습니다.
        </p>

        <h2>5. 광고와 쿠키</h2>
        <p>
          서비스는 Google 애드센스와 카카오 애드핏 광고를 보여 줍니다. Google을 비롯한 광고 회사는 쿠키 등을 써서 이
          사이트나 다른 사이트의 방문 기록을 바탕으로 광고를 보여 줄 수 있습니다.
        </p>
        <ul>
          <li>
            Google 맞춤 광고는{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google 광고 설정</a>에서 끌 수
            있습니다.
          </li>
          <li>
            Google이 정보를 쓰는 방법은{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              Google 안내 페이지
            </a>
            에 있습니다.
          </li>
          <li>브라우저 설정에서 쿠키를 막거나 지울 수 있습니다.</li>
        </ul>
        <p>
          서비스는 로그인 유지, 화면 언어, 빠른 화면 표시를 위해 로그인 시각, 언어, 북마크 사본을 이용자의 브라우저에
          저장합니다. 여러 사람이 쓰는 컴퓨터에서는 사용 후 꼭 로그아웃해 주세요.
        </p>

        <h2>6. 이용자의 권리</h2>
        <p>
          이용자는 언제든 자신의 정보를 보거나, 고치거나, 지우거나, 처리를 멈춰 달라고 요청할 수 있습니다. 아래 연락처로
          알려 주시면 처리하고 결과를 알려 드립니다. 서비스는 만 14세 미만 어린이의 가입을 받지 않습니다.
        </p>

        <h2>7. 정보 보호</h2>
        <p>
          모든 통신은 암호화(HTTPS)하고, 북마크는 본인 계정으로 로그인했을 때만 읽고 쓸 수 있게 막아 둡니다. 로그인한 지
          7일이 지나면 자동으로 로그아웃됩니다.
        </p>

        <h2>8. 문의와 변경 안내</h2>
        <p>
          개인정보 담당: MarkMind 운영자 (<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>)
        </p>
        <p>이 방침이 바뀌면 이 페이지에 바뀐 내용과 시행일을 알립니다.</p>
      </article>
    </DocsShell>
  )
}
