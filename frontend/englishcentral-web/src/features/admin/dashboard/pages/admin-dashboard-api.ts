import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoint";

export type AdminDashboardOverview = {
  year: number;
  summary: { totalStudents: number; totalTeachers: number; newStudents: number; previousPeriodNewStudents: number; newStudentsGrowthPercent: number; newTeachers: number; previousPeriodNewTeachers: number; newTeachersGrowthPercent: number; activityRatePercent: number };
  enrollmentTrend: Array<{ month: number; label: string; currentYearCount: number; previousYearCount: number }>;
  studentGenderDistribution: Array<{ category: string; count: number }>;
  classLevelDistribution: Array<{ category: string; count: number }>;
};

export const adminDashboardApi = {
  async getOverview(year: number) {
    const response = await api.get<AdminDashboardOverview>(ENDPOINTS.ADMIN_DASHBOARD.OVERVIEW, { params: { year } });
    return response.data;
  },
};
