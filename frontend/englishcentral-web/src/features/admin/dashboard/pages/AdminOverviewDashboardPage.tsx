import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, UserRound, UsersRound } from "lucide-react";
import { toastDanger } from "@/components/ui";
import { getAuthErrorMessage } from "@/features/public/auth/api/auth-api";
import { adminDashboardApi, type AdminDashboardOverview } from "./admin-dashboard-api";
import styles from "./AdminOverviewDashboardPage.module.scss";

const number = (value: number) => new Intl.NumberFormat("vi-VN").format(value);
const percent = (value: number | null | undefined) => {
  const normalizedValue = typeof value === "number" && Number.isFinite(value) ? value : 0;
  return `${normalizedValue >= 0 ? "+" : ""}${normalizedValue.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;
};

export function AdminOverviewDashboardPage() {
  const year = new Date().getFullYear();
  const [data, setData] = useState<AdminDashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let mounted = true;
    adminDashboardApi.getOverview(year).then((result) => mounted && setData(result)).catch((error) => mounted && toastDanger(getAuthErrorMessage(error))).finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [year]);

  const genderTotal = useMemo(() => data?.studentGenderDistribution.reduce((sum, item) => sum + item.count, 0) ?? 0, [data]);
  const levelTotal = useMemo(() => data?.classLevelDistribution.reduce((sum, item) => sum + item.count, 0) ?? 0, [data]);
  if (loading) return <div className={styles.state}>Đang tải dữ liệu dashboard...</div>;
  if (!data) return <div className={styles.state}>Chưa có dữ liệu dashboard.</div>;

  const { summary, enrollmentTrend } = data;
  const max = Math.max(1, ...enrollmentTrend.map((item) => item.currentYearCount));
  const x = (index: number) => (index / Math.max(1, enrollmentTrend.length - 1)) * 792 + 9;
  const y = (value: number) => 168 - (value / max) * 130;
  const points = enrollmentTrend.map((item, index) => `${x(index)},${y(item.currentYearCount)}`).join(" ");
  const genderMale = genderTotal ? Math.round((genderTotal && (data.studentGenderDistribution[0]?.count ?? 0) / genderTotal) * 100) : 0;
  const levelGradient = data.classLevelDistribution.reduce<{ text: string[]; offset: number }>((result, item, index) => { const value = levelTotal ? item.count / levelTotal * 100 : 0; result.text.push(`${["#0ea5e9", "#8b5cf6", "#f59e0b"][index % 3]} ${result.offset}% ${result.offset + value}%`); result.offset += value; return result; }, { text: [], offset: 0 }).text.join(", ") || "#e2e8f0 0 100%";
  const stats = [
    ["Học sinh", number(summary.totalStudents), "Tổng số học sinh", summary.newStudentsGrowthPercent, UsersRound, "blue"],
    ["Nhân viên", number(summary.totalTeachers), "Tổng số nhân viên", summary.newTeachersGrowthPercent, BriefcaseBusiness, "violet"],
    ["Học sinh mới", number(summary.newStudents), "Trong năm nay", summary.newStudentsGrowthPercent, GraduationCap, "amber"],
    ["Tỷ lệ hoạt động", `${summary.activityRatePercent}%`, "Tỷ lệ hoạt động hiện tại", summary.activityRatePercent, UserRound, "emerald"],
  ] as const;

  return <div className={styles.page}>
    <section className={styles.header}><div><span className={styles.eyebrow}>Tổng quan trung tâm</span><h1>Dashboard</h1><p>Theo dõi nhanh tình hình học sinh, nhân viên và hoạt động đào tạo trong trung tâm.</p></div><div className={styles.period}><span>Khoảng thời gian</span><strong>Năm {data.year}</strong></div></section>
    <section className={styles.statsGrid}>{stats.map(([label, value, detail, change, Icon, tone]) => <article className={styles.statCard} key={label}><div className={`${styles.statIcon} ${styles[tone]}`}><Icon size={20} /></div><div className={styles.statHeading}><span>{label}</span><em><ArrowUpRight size={13} /> {percent(change)}</em></div><strong>{value}</strong><small>{detail}</small></article>)}</section>
    <section className={styles.mainGrid}>
      <article className={`${styles.panel} ${styles.enrollmentPanel}`}><div className={styles.panelHeader}><div><h2>Học sinh đăng ký</h2><p>Số lượng đăng ký mới theo từng tháng</p></div><span className={styles.yearLabel}>Năm {data.year}</span></div><div className={styles.chartArea}><div className={styles.yAxis}><span>{max}</span><span>{Math.round(max * .66)}</span><span>{Math.round(max * .33)}</span><span>0</span></div><svg className={styles.lineChart} viewBox="0 0 810 190" preserveAspectRatio="none"><line x1="0" y1="168" x2="810" y2="168" /><line x1="0" y1="125" x2="810" y2="125" /><line x1="0" y1="82" x2="810" y2="82" /><line x1="0" y1="39" x2="810" y2="39" /><polyline points={points} />{enrollmentTrend.map((item, index) => <circle key={item.month} cx={x(index)} cy={y(item.currentYearCount)} r="4" />)}</svg><div className={styles.xAxis}>{enrollmentTrend.map((item) => <span key={item.month}>{item.label}</span>)}</div></div></article>
      <article className={styles.panel}><div className={styles.panelHeader}><div><h2>Giới tính học sinh</h2><p>Phân bổ học sinh hiện tại</p></div></div><div className={styles.donutLayout}><div className={styles.donut} style={{ background: `conic-gradient(#2563eb 0 ${genderMale}%, #c4b5fd ${genderMale}% 100%)` }}><strong>{number(genderTotal)}</strong><span>Học sinh</span></div><div className={styles.legend}>{data.studentGenderDistribution.map((item, index) => <span key={item.category}><i className={index === 0 ? styles.male : styles.female} />{item.category}<b>{genderTotal ? Math.round(item.count / genderTotal * 100) : 0}%</b></span>)}</div></div></article>
      <article className={styles.panel}><div className={styles.panelHeader}><div><h2>Cấp độ lớp học</h2><p>Phân bổ theo level</p></div></div><div className={styles.donutLayout}><div className={styles.donut} style={{ background: `conic-gradient(${levelGradient})` }}><strong>{number(levelTotal)}</strong><span>Lớp học</span></div><div className={styles.legend}>{data.classLevelDistribution.map((item, index) => <span key={item.category}><i className={[styles.foundation, styles.intermediate, styles.advanced][index % 3]} />{item.category}<b>{levelTotal ? Math.round(item.count / levelTotal * 100) : 0}%</b></span>)}</div></div></article>
      <article className={`${styles.panel} ${styles.enrollmentSummary}`}><div className={styles.panelHeader}><div><h2>Học sinh mới</h2><p>So sánh với kỳ trước</p></div><strong className={styles.summaryValue}>{percent(summary.newStudentsGrowthPercent)}</strong></div><div className={styles.summaryBars}><span style={{ height: `${Math.min(100, summary.previousPeriodNewStudents)}%` }} /><span style={{ height: `${Math.min(100, summary.newStudents)}%` }} /></div><div className={styles.summaryLabels}><span>Kỳ trước: {summary.previousPeriodNewStudents}</span><span>Năm nay: {summary.newStudents}</span></div></article>
    </section>
  </div>;
}
