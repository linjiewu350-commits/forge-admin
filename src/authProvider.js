import { fetchMe, isJwtExpired, login } from "@forge/api-client";
import { clearAdminToken, readAdminToken, writeAdminToken } from "./adminToken.js";

const baseUrl = import.meta.env.VITE_FORGE_API_BASE ?? "";

/** @type {import("@refinedev/core").AuthProvider} */
export const forgeAuthProvider = {
  login: async ({ email, password, remember }) => {
    const rawEmail = String(email || "").trim();
    const rawPassword = String(password || "");
    const persist = remember !== false;
    const res = await login(
      { email: rawEmail, password: rawPassword },
      { baseUrl },
    );
    if (isJwtExpired(res.token)) {
      throw new Error("登录返回的令牌已过期，请检查服务器时间。");
    }
    writeAdminToken(res.token, persist);
    return { success: true, redirectTo: "/" };
  },
  logout: async () => {
    clearAdminToken();
    return { success: true, redirectTo: "/login" };
  },
  check: async () => {
    const t = readAdminToken();
    if (!t) {
      return { authenticated: false, redirectTo: "/login" };
    }
    try {
      const me = await fetchMe({ baseUrl, token: t });
      if (me.user.role !== "admin") {
        clearAdminToken();
        return {
          authenticated: false,
          redirectTo: "/login",
          error: { message: "当前账号不是管理员（需在 FORGE_ADMIN_EMAILS 中配置邮箱）", name: "FORBIDDEN" },
        };
      }
      return { authenticated: true };
    } catch {
      clearAdminToken();
      return { authenticated: false, redirectTo: "/login" };
    }
  },
  getPermissions: async () => null,
  getIdentity: async () => {
    const t = readAdminToken();
    if (!t) {
      return null;
    }
    try {
      const me = await fetchMe({ baseUrl, token: t });
      return {
        id: me.user.id,
        name: me.user.displayName || me.user.email,
        email: me.user.email,
      };
    } catch {
      return null;
    }
  },
  onError: async (error) => {
    if (/** @type {*} */ (error)?.status === 401) {
      clearAdminToken();
      return { logout: true };
    }
    return { error };
  },
};
