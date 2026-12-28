import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoint";

export type AdminBranch = { id: number; code: string; name: string; address?: string | null; phoneNumber?: string | null; isActive: boolean; isSystemDefault?: boolean | string | number | null; createdAt: string };
export type BranchPayload = { code: string; name: string; address?: string | null; phoneNumber?: string | null; isActive: boolean };
export type BranchCreatePayload = { name: string; address?: string | null; phoneNumber?: string | null };
export type BranchUpdatePayload = Omit<BranchPayload, "code">;

const unwrap = <T>(data: any) => data?.data ?? data?.result ?? data;
export const adminBranchesApi = {
  async getList(params: { page?: number; pageSize?: number; keyword?: string; isActive?: boolean } = {}) { const response = await api.get(ENDPOINTS.ADMIN_BRANCHES.GET_LIST, { params: { Page: params.page ?? 1, PageSize: params.pageSize ?? 100, Keyword: params.keyword, IsActive: params.isActive } }); return unwrap<{ items: AdminBranch[]; totalItems: number }>(response.data); },
  async getById(id: string | number) { const response = await api.get(ENDPOINTS.ADMIN_BRANCHES.GET_BY_ID(id)); return unwrap<AdminBranch>(response.data); },
  async create(payload: BranchCreatePayload) { const response = await api.post(ENDPOINTS.ADMIN_BRANCHES.CREATE, payload); return unwrap<AdminBranch>(response.data); },
  async update(id: number, payload: BranchUpdatePayload) { const { isActive: _isActive, ...updatePayload } = payload; const response = await api.put(ENDPOINTS.ADMIN_BRANCHES.UPDATE(id), { id, ...updatePayload }); return unwrap<AdminBranch>(response.data); },
  async delete(id: number) { return api.delete(ENDPOINTS.ADMIN_BRANCHES.DELETE(id)); },
};
