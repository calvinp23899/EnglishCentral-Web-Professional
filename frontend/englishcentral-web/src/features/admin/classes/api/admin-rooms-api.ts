import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoint";

export type AdminRoom = {
  publicId?: string;
  id: number;
  code: string;
  name: string;
  capacity: number;
  building?: string | null;
  floor?: number | null;
  isActive: boolean;
  branchId?: number | null;
};

export type RoomFormPayload = {
  branchId?: number | null;
  name: string;
  capacity: number;
  building?: string | null;
  floor?: number | null;
  isActive: boolean;
};

export type UpdateRoomPayload = RoomFormPayload & {
  id: number;
};

export type RoomAsset = { id: number; roomId: number; name: string; quantity: number; notes?: string | null };
export type RoomAssetPayload = { name: string; quantity: number; notes?: string | null };
export type UserClassSchedule = {
  id: number;
  classId: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  effectiveFrom: string;
  effectiveTo: string;
};
export type CreateClassSchedulePayload = { classId: number; dayOfWeek: number; startTime: string; endTime: string; effectiveFrom: string; effectiveTo: string };

type ApiResult<T> = {
  isSuccess: boolean;
  data?: T;
  error?: string;
};

type PagedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};

const unwrap = <T>(response: ApiResult<T>, fallbackMessage: string) => {
  if (!response.isSuccess || response.data === undefined) {
    throw new Error(response.error ?? fallbackMessage);
  }

  return response.data;
};

export const adminRoomsApi = {
  async getPagedList(params: {
    page: number;
    pageSize: number;
    keyword?: string;
    sortBy?: string;
    isDescending?: boolean;
    isActive?: boolean;
  }) {
    const response = await api.get<ApiResult<PagedResult<AdminRoom>>>(
      ENDPOINTS.ADMIN_ROOMS.GET_LIST,
      {
        params: {
          Page: params.page,
          PageSize: params.pageSize,
          Keyword: params.keyword || undefined,
          SortBy: params.sortBy,
          IsDescending: params.isDescending,
          IsActive: params.isActive,
        },
      },
    );

    return unwrap(response.data, "Không thể tải danh sách phòng học.");
  },

  async getList() {
    const response = await api.get<ApiResult<PagedResult<AdminRoom>>>(
      ENDPOINTS.ADMIN_ROOMS.GET_LIST,
      {
        params: {
          Page: 1,
          PageSize: 1000,
          IsActive: true,
          SortBy: "name",
          IsDescending: false,
        },
      },
    );

    return unwrap(response.data, "Không thể tải danh sách phòng học.").items;
  },

  async getById(id: string | number) {
    const response = await api.get<ApiResult<AdminRoom>>(ENDPOINTS.ADMIN_ROOMS.GET_BY_ID(id));
    return unwrap(response.data, "Không thể tải thông tin phòng học.");
  },

  async create(payload: RoomFormPayload) {
    const response = await api.post<ApiResult<AdminRoom>>(ENDPOINTS.ADMIN_ROOMS.CREATE, payload);
    return unwrap(response.data, "Không thể tạo phòng học.");
  },

  async update(id: string | number, payload: UpdateRoomPayload) {
    const response = await api.put<ApiResult<AdminRoom>>(ENDPOINTS.ADMIN_ROOMS.UPDATE(id), payload);
    return unwrap(response.data, "Không thể cập nhật phòng học.");
  },

  async delete(id: string | number) {
    const response = await api.delete<ApiResult<boolean>>(ENDPOINTS.ADMIN_ROOMS.DELETE(id));
    return unwrap(response.data, "Không thể xóa phòng học.");
  },

  async getAssets(roomId: string | number) {
    const response = await api.get<ApiResult<RoomAsset[]>>(ENDPOINTS.ADMIN_ROOM_ASSETS.GET_LIST(roomId));
    return unwrap(response.data, "Không thể tải dụng cụ phòng học.");
  },

  async createAsset(roomId: string | number, payload: RoomAssetPayload) {
    const response = await api.post<ApiResult<RoomAsset>>(ENDPOINTS.ADMIN_ROOM_ASSETS.CREATE(roomId), payload);
    return unwrap(response.data, "Không thể thêm dụng cụ phòng học.");
  },

  async updateAsset(roomId: string | number, id: string | number, payload: RoomAssetPayload) {
    const response = await api.put<ApiResult<RoomAsset>>(ENDPOINTS.ADMIN_ROOM_ASSETS.UPDATE(roomId, id), payload);
    return unwrap(response.data, "Không thể cập nhật dụng cụ phòng học.");
  },

  async deleteAsset(roomId: string | number, id: string | number) {
    const response = await api.delete<ApiResult<boolean>>(ENDPOINTS.ADMIN_ROOM_ASSETS.DELETE(roomId, id));
    return unwrap(response.data, "Không thể xóa dụng cụ phòng học.");
  },

  async getSchedulesByUser(userId: string | number, params: { date?: string; fromDate?: string; toDate?: string } = {}) {
    const response = await api.get<ApiResult<UserClassSchedule[]>>(
      ENDPOINTS.ADMIN_CLASS_SCHEDULES.GET_BY_USER(userId),
      { params },
    );
    return unwrap(response.data, "Không thể tải lịch học.");
  },

  async createClassSchedule(payload: CreateClassSchedulePayload) {
    const response = await api.post<ApiResult<UserClassSchedule>>(ENDPOINTS.ADMIN_CLASS_SCHEDULES.CREATE, payload);
    return unwrap(response.data, "Không thể tạo lịch học.");
  },
};
