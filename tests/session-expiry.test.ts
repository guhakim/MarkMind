import { test, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { SESSION_MS, getSessionRemaining, clearSession } from "../lib/session-expiry.ts"

function fakeStore() {
  const m = new Map<string, string>()
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => { m.set(k, v) },
    removeItem: (k: string) => { m.delete(k) },
  }
}

beforeEach(() => clearSession(fakeStore()))

const DAY = 24 * 60 * 60 * 1000

test("세션은 7일이고, 다시 확인해도 연장되지 않는다", () => {
  const s = fakeStore()
  assert.equal(SESSION_MS, 7 * DAY)
  assert.equal(getSessionRemaining("a", 1000, s), 7 * DAY)
  assert.equal(getSessionRemaining("a", 1000 + 5 * DAY, s), 2 * DAY)
  assert.equal(getSessionRemaining("a", 1000 + SESSION_MS, s), 0)
  assert.equal(getSessionRemaining("a", 1000 + 30 * DAY, s), 0)
})

test("로그아웃 후 다시 로그인하거나 계정이 바뀌면 새로 7일을 센다", () => {
  const s = fakeStore()
  getSessionRemaining("a", 1000, s)
  assert.equal(getSessionRemaining("b", 50_000, s), SESSION_MS)
  clearSession(s)
  assert.equal(getSessionRemaining("b", 90_000, s), SESSION_MS)
})

test("저장소가 막혀 있어도 만료된다", () => {
  const fail = () => { throw new Error("blocked") }
  const s = { getItem: fail, setItem: fail, removeItem: fail }
  assert.equal(getSessionRemaining("a", 1000, s), SESSION_MS)
  assert.equal(getSessionRemaining("a", 1000 + SESSION_MS, s), 0)
})
