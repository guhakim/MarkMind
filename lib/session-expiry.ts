// 로그인 후 SESSION_MS가 지나면 활동 여부와 관계없이 다시 로그인하게 한다.
// 로그인 시각은 localStorage에 둔다 — 새로고침하거나 탭을 다시 열어도 시간이 연장되지 않는다.
export const SESSION_MS = 7 * 24 * 60 * 60 * 1000 // 7일

const SESSION_KEY = "markmind-session"

type SessionStore = Pick<Storage, "getItem" | "setItem" | "removeItem">

// 저장소를 못 쓰는 환경에서도 현재 탭에서는 만료가 동작하도록 메모리에도 남긴다.
let memory: string | null = null

function defaultStore(): SessionStore | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null
  } catch {
    return null
  }
}

// 남은 시간(ms)을 돌려준다. 기록이 없거나 다른 계정이면 지금을 로그인 시각으로 기록한다.
export function getSessionRemaining(uid: string, now = Date.now(), store = defaultStore()): number {
  let raw = memory
  try { raw = store?.getItem(SESSION_KEY) ?? memory } catch { /* 메모리 값 사용 */ }

  const sep = raw?.indexOf(":") ?? -1
  const startedAt = raw && sep > 0 ? Number(raw.slice(0, sep)) : NaN
  // 기록이 미래 시각이면(기기 시계 변경) 믿을 수 없으므로 새로 기록한다.
  if (raw && raw.slice(sep + 1) === uid && Number.isFinite(startedAt) && startedAt <= now) {
    return Math.max(0, startedAt + SESSION_MS - now)
  }

  memory = `${now}:${uid}`
  try { store?.setItem(SESSION_KEY, memory) } catch { /* 메모리 값만 사용 */ }
  return SESSION_MS
}

export function clearSession(store = defaultStore()): void {
  memory = null
  try { store?.removeItem(SESSION_KEY) } catch { /* 저장소 사용 불가 */ }
}
