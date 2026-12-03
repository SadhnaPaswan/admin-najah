import {
  clearAuthStorage,
  getTokenExpirationMs,
  isTokenValid,
  parseJwt,
} from "./auth";

function makeJwt(payload) {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  const body = btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return `${header}.${body}.signature`;
}

describe("auth utilities", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  test("rejects missing or placeholder tokens", () => {
    expect(isTokenValid(null)).toBe(false);
    expect(isTokenValid("")).toBe(false);
    expect(isTokenValid("undefined")).toBe(false);
    expect(isTokenValid("null")).toBe(false);
  });

  test("accepts valid 1-week JWT and parses exp", () => {
    const oneWeekSec = 7 * 24 * 60 * 60;
    const expSec = Math.floor(Date.now() / 1000) + oneWeekSec;
    const token = makeJwt({ id: "admin-1", exp: expSec });

    expect(parseJwt(token)?.id).toBe("admin-1");
    expect(getTokenExpirationMs(token)).toBe(expSec * 1000);
    expect(isTokenValid(token)).toBe(true);
  });

  test("rejects expired JWT token", () => {
    const expiredSec = Math.floor(Date.now() / 1000) - 10;
    const token = makeJwt({ id: "admin-1", exp: expiredSec });

    expect(isTokenValid(token)).toBe(false);
  });

  test("clearAuthStorage wipes both localStorage and sessionStorage", () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("extra", "123");
    sessionStorage.setItem("temp", "xyz");

    clearAuthStorage();

    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
  });
});
