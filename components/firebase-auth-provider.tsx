"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { onAuthStateChanged, signOut, User } from "firebase/auth"
import { auth, db } from "@/lib/firebase"
import { subscribeToPush } from "@/lib/firebase-messaging"
import { doc, setDoc } from "firebase/firestore"
import { toast } from "sonner"
import { useLanguage } from "@/lib/i18n"
import { clearSession, getSessionRemaining } from "@/lib/session-expiry"

interface AuthContextType {
  user: User | null
  loading: boolean
  pushSubscription: PushSubscriptionJSON | null
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  pushSubscription: null,
})

export function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
  // app/layout.tsx 기준 LanguageProvider > FirebaseAuthProvider 순서이므로 안전하게 사용 가능
  const { t } = useLanguage()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [pushSubscription, setPushSubscription] = useState<PushSubscriptionJSON | null>(null)

  // 로그인 후 7일이 지나면 로그아웃한다. 백그라운드 탭·절전 중에는 타이머가 늦어지므로
  // 화면으로 돌아올 때도 다시 확인한다.
  useEffect(() => {
    if (!user) return
    let done = false
    const expireIfDue = () => {
      if (done || getSessionRemaining(user.uid) > 0) return
      done = true
      signOut(auth)
        .then(() => toast.info(t("auth.sessionExpired")))
        .catch((err) => { done = false; console.error("[auth] 만료 로그아웃 실패:", err) })
    }
    const timer = setInterval(expireIfDue, 1000)
    document.addEventListener("visibilitychange", expireIfDue)
    window.addEventListener("pageshow", expireIfDue)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", expireIfDue)
      window.removeEventListener("pageshow", expireIfDue)
    }
  }, [user, t])

  // Push 구독 (로그인 직후) — Firestore에도 저장해 서버 cron이 사용
  useEffect(() => {
    if (!user) { setPushSubscription(null); return }
    subscribeToPush().then(async (sub) => {
      setPushSubscription(sub)
      if (sub) {
        // 이 쓰기가 실패하면 서버 cron이 구독 정보를 찾지 못해 푸시가 조용히 죽는다.
        // 과거에 firestore.rules가 users/{uid} 쓰기를 막아 실제로 그랬고,
        // 에러를 삼키는 바람에 아무도 알아채지 못했다 — 그래서 반드시 남긴다.
        await setDoc(doc(db, "users", user.uid), { pushSubscription: sub }, { merge: true })
          .catch((err) => { console.error("[push] 구독 정보 저장 실패 — 서버 알림이 동작하지 않습니다:", err) })
      }
    }).catch((err) => { console.error("[push] 구독 처리 실패:", err) })
  }, [user?.uid])

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 2000)
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      clearTimeout(timeout)
      if (!u) {
        clearSession()
        document.documentElement.removeAttribute("data-session")
      } else if (getSessionRemaining(u.uid) <= 0) {
        // 이미 만료된 채로 다시 열었다 — 북마크 화면을 잠깐이라도 보여 주지 않고 바로 로그아웃한다.
        signOut(auth).catch((err) => { console.error("[auth] 만료 로그아웃 실패:", err); setLoading(false) })
        return
      }
      setUser(u)
      setLoading(false)
    })
    return () => { clearTimeout(timeout); unsubscribe() }
  }, [])

  return <AuthContext.Provider value={{ user, loading, pushSubscription }}>{children}</AuthContext.Provider>
}

export function useFirebaseAuth() {
  return useContext(AuthContext)
}
