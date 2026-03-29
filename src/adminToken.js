import { isJwtExpired } from "@forge/api-client";

export const ADMIN_TOKEN_KEY = "forge_admin_token";

export function clearAdminToken() {
  try {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * @param {string | null} t
 * @param {boolean} persist
 */
export function writeAdminToken(t, persist) {
  try {
    clearAdminToken();
    if (!t) {
      return;
    }
    if (persist) {
      localStorage.setItem(ADMIN_TOKEN_KEY, t);
    } else {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, t);
    }
  } catch {
    /* ignore */
  }
}

/**
 * @returns {string | null}
 */
export function readAdminToken() {
  try {
    let t = sessionStorage.getItem(ADMIN_TOKEN_KEY);
    if (!t) {
      t = localStorage.getItem(ADMIN_TOKEN_KEY);
    }
    if (!t) {
      return null;
    }
    if (isJwtExpired(t)) {
      clearAdminToken();
      return null;
    }
    return t;
  } catch {
    return null;
  }
}
