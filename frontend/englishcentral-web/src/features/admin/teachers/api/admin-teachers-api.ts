import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoint";

export type AdminTeacher = {
  publicId: string;
  id: number;
  branchId?: number | null;
  teacherCode: string;
  fullName: string;
  email?: string | null;
  phoneNumber?: string | null;
  dateOfBirth?: string | null;
  gender: string | number;
  address?: string | null;
  nationalId?: string | null;
  nationalIdIssuedDate?: string | null;
  nationalIdIssuedPlace?: string | null;
  specialization?: string | null;
  bio?: string | null;
  degree?: string | null;
  yearsOfExperience?: number | null;
  certifications?: string[] | null;
  hireDate?: string | null;
  contractType?: string | number | null;
  contractEndDate?: string | null;
  status: number | string;
  salaryType: string | number;
  baseSalary?: number | null;
  hourlyRate?: number | null;
  bankAccountNumber?: string | null;
  bankName?: string | null;
  taxCode?: string | null;
  createdAt: string;
  updatedAt?: string | null;
  account?: {
    accountId: number;
    accountEmail: string;
    isActive: boolean;
  } | null;
};

export type TeacherFormPayload = {
  branchId?: number | null;
  fullName: string;
  email?: string | null;
  phoneNumber?: string | null;
  dateOfBirth?: string | null;
  gender: string;
  address?: string | null;
  nationalId?: string | null;
  nationalIdIssuedDate?: string | null;
  nationalIdIssuedPlace?: string | null;
  specialization?: string | null;
  bio?: string | null;
  degree?: string | null;
  yearsOfExperience?: number | null;
  certifications?: string[] | null;
  hireDate: string;
  contractType?: string | null;
  contractEndDate?: string | null;
  status: string;
  salaryType: string;
  baseSalary?: number | null;
  hourlyRate?: number | null;
  bankAccountNumber?: string | null;
  bankName?: string | null;
  taxCode?: string | null;
  NewPassword?: string | null;
};

export type CreateAdminTeacherPayload = TeacherFormPayload & {
  isAccountExists: boolean;
  account: {
    userId?: number | null;
    email?: string | null;
    phoneNumber?: string | null;
    fullName?: string | null;
    role?: string | null;
    password?: string | null;
  };
};

type PagedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};

type ApiResult<T> = {
  isSuccess: boolean;
  data?: T;
  error?: string;
};

export type DownloadFileResult = {
  blob: Blob;
  fileName?: string;
};

const unwrap = <T>(response: ApiResult<T>, fallbackMessage: string) => {
  if (!response.isSuccess || response.data === undefined) {
    throw new Error(response.error ?? fallbackMessage);
  }

  return response.data;
};

export const adminTeachersApi = {
  async getList(params: {
    page: number;
    pageSize: number;
    keyword?: string;
    sortBy?: string;
    isDescending?: boolean;
    status?: string;
    role?: string;
    hireDateFrom?: string;
    hireDateTo?: string;
  }) {
    const response = await api.get<ApiResult<PagedResult<AdminTeacher>>>(
      ENDPOINTS.ADMIN_TEACHERS.GET_LIST,
      {
        params: {
          Page: params.page,
          PageSize: params.pageSize,
          Keyword: params.keyword || undefined,
          SortBy: params.sortBy,
          IsDescending: params.isDescending,
          Status: params.status || undefined,
          Role: params.role || undefined,
          HireDateFrom: params.hireDateFrom || undefined,
          HireDateTo: params.hireDateTo || undefined,
        },
      }
    );

    return unwrap(response.data, "Không thể tải danh sách giáo viên.");
  },

  async downloadExcel(): Promise<DownloadFileResult> {
    const response = await api.get<Blob>(
      ENDPOINTS.ADMIN_TEACHERS.DOWNLOAD_EXCEL,
      { responseType: "blob" },
    );

    const contentDisposition = response.headers["content-disposition"];
    const fileNameMatch = contentDisposition?.match(/filename\*=UTF-8''([^;]+)|filename="?([^"]+)"?/i);
    const fileName = fileNameMatch?.[1] || fileNameMatch?.[2];

    return {
      blob: response.data,
      fileName: fileName ? decodeURIComponent(fileName) : undefined,
    };
  },

  async getById(id: string | number) {
    const response = await api.get<ApiResult<AdminTeacher>>(
      ENDPOINTS.ADMIN_TEACHERS.GET_BY_ID(id)
    );

    return unwrap(response.data, "Không thể tải thông tin giáo viên.");
  },

  async create(payload: CreateAdminTeacherPayload) {
    const response = await api.post<ApiResult<AdminTeacher>>(
      ENDPOINTS.ADMIN_TEACHERS.CREATE,
      payload
    );

    return unwrap(response.data, "Không thể tạo giáo viên.");
  },

  async update(id: string | number, payload: TeacherFormPayload) {
    const response = await api.put<ApiResult<AdminTeacher>>(
      ENDPOINTS.ADMIN_TEACHERS.UPDATE(id),
      payload
    );

    return unwrap(response.data, "Không thể cập nhật giáo viên.");
  },

  async delete(id: string | number) {
    const response = await api.delete<ApiResult<boolean>>(
      ENDPOINTS.ADMIN_TEACHERS.DELETE(id)
    );

    return unwrap(response.data, "Không thể xóa giáo viên.");
  },
};
