import axios from "axios";

const INVALID_TOKEN_VALUES = new Set(["", "undefined", "null"]);
let interceptorsInstalled = false;
let isRedirecting = false;

/**
 * Decode a JWT payload without throwing on malformed or non-JWT tokens.
 */
export function parseJwt(token) {
  if (typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const jsonPayload = decodeURIComponent(
      atob(padded)
        .split("")
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

/**
 * Return the JWT expiration timestamp in milliseconds, or null if unavailable.
 */
export function getTokenExpirationMs(token = localStorage.getItem("token")) {
  const payload = parseJwt(token);
  if (typeof payload?.exp === "number" && Number.isFinite(payload.exp)) {
    return payload.exp * 1000;
  }
  return null;
}

/**
 * Check whether a stored auth token exists and has not expired.
 */
export function isTokenValid(token = localStorage.getItem("token")) {
  if (typeof token !== "string" || INVALID_TOKEN_VALUES.has(token.trim())) {
    return false;
  }

  const expMs = getTokenExpirationMs(token);
  if (expMs !== null && Date.now() >= expMs) {
    return false;
  }

  return true;
}

/**
 * Wipe all browser storage for the current origin.
 */
export function clearAuthStorage() {
  localStorage.clear();
  sessionStorage.clear();
}

/**
 * Clear all storage and redirect to the login page ("/").
 */
export function clearAuthAndRedirect() {
  clearAuthStorage();
  if (window.location.pathname !== "/" && !isRedirecting) {
    isRedirecting = true;
    window.location.replace("/");
  }
}

function isProtectedApiRequest(url) {
  if (!url) return false;
  const isAppApi = url.includes("server.najahacademy.in") || url.startsWith("/api");
  return isAppApi && !url.includes("/admin/login");
}

/**
 * Install global 401 handlers on default axios and window.fetch once.
 */
export function setupAuthInterceptors() {
  if (interceptorsInstalled) return;
  interceptorsInstalled = true;

  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      const requestUrl = error.config?.url || "";
      if (error.response?.status === 401 && isProtectedApiRequest(requestUrl)) {
        clearAuthAndRedirect();
      }
      return Promise.reject(error);
    }
  );

  if (typeof window !== "undefined" && typeof window.fetch === "function") {
    const originalFetch = window.fetch.bind(window);
    window.fetch = async (input, init) => {
      const response = await originalFetch(input, init);
      const requestUrl =
        typeof input === "string" ? input : input?.url || String(input || "");
      if (response.status === 401 && isProtectedApiRequest(requestUrl)) {
        clearAuthAndRedirect();
      }
      return response;
    };
  }
}
