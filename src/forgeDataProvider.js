import {
  adminCreateLlmProfile,
  adminDeleteLlmProfile,
  adminGetLlmProfile,
  adminListLlmProfiles,
  adminPatchLlmProfile,
} from "@forge/api-client";
import { readAdminToken } from "./adminToken.js";

const baseUrl = import.meta.env.VITE_FORGE_API_BASE ?? "";

function token() {
  return readAdminToken();
}

/** @type {import("@refinedev/core").DataProvider} */
export const forgeDataProvider = {
  getApiUrl: () => "",
  async getList({ resource }) {
    if (resource === "llm-profiles") {
      const r = await adminListLlmProfiles({ baseUrl, token: token() });
      const items = Array.isArray(r.items) ? r.items : [];
      return { data: items, total: items.length };
    }
    throw new Error(`未知资源: ${resource}`);
  },
  async getOne({ resource, id }) {
    if (resource === "llm-profiles" && id) {
      const row = await adminGetLlmProfile(String(id), { baseUrl, token: token() });
      return { data: row };
    }
    throw new Error(`未知资源: ${resource}`);
  },
  async create({ resource, variables }) {
    if (resource === "llm-profiles") {
      const row = await adminCreateLlmProfile(/** @type {*} */ (variables), {
        baseUrl,
        token: token(),
      });
      return { data: row };
    }
    throw new Error(`未知资源: ${resource}`);
  },
  async update({ id, resource, variables }) {
    if (resource === "llm-profiles" && id) {
      const row = await adminPatchLlmProfile(String(id), /** @type {*} */ (variables), {
        baseUrl,
        token: token(),
      });
      return { data: row };
    }
    throw new Error(`未知资源: ${resource}`);
  },
  async deleteOne({ resource, id }) {
    if (resource === "llm-profiles" && id) {
      await adminDeleteLlmProfile(String(id), { baseUrl, token: token() });
      return { data: { id: String(id) } };
    }
    throw new Error(`未知资源: ${resource}`);
  },
  getMany: async () => {
    throw new Error("getMany 未实现");
  },
  createMany: async () => {
    throw new Error("createMany 未实现");
  },
  deleteMany: async () => {
    throw new Error("deleteMany 未实现");
  },
  updateMany: async () => {
    throw new Error("updateMany 未实现");
  },
  custom: async () => {
    throw new Error("custom 未实现");
  },
};
