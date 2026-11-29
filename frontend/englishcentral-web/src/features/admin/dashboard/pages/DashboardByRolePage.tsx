import { getStoredAdminUser } from "@/features/public/auth/api/auth-api";

import { AdminOverviewDashboardPage } from "./AdminOverviewDashboardPage";
import { TeacherDashboardPage } from "./TeacherDashboardPage";

export function DashboardByRolePage() {
  const roles = getStoredAdminUser()?.roles ?? [];
  const isTeacher = roles.some((role) => role.toLowerCase() === "teacher");

  return isTeacher ? <TeacherDashboardPage /> : <AdminOverviewDashboardPage />;
}
