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

test("세션은 1분이고, 다시 확인해도 연장되지 않는다", () => {
  const s = fakeStore()
  assert.equal(getSessionRemaining("a", 1000, s), 60_000)
  assert.equal(getSessionRemaining("a", 41_000, s), 20_000)
  assert.equal(getSessionRemaining("a", 1000 + SESSION_MS, s), 0)
  assert.equal(getSessionRemaining("a", 9_999_999, s), 0)
})

test("로그아웃 후 다시 로그인하거나 계정이 바뀌면 새로 1분을 센다", () => {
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
