import { ArrowUpRight, BriefcaseBusiness, GraduationCap, UserRound, UsersRound } from "lucide-react";

import styles from "./AdminOverviewDashboardPage.module.scss";

const stats = [
  { label: "Học sinh", value: "428", detail: "1.284 tổng số học sinh", change: "+8,4%", icon: UsersRound, tone: "blue" },
  { label: "Nhân viên", value: "36", detail: "48 tổng số nhân viên", change: "+4,2%", icon: BriefcaseBusiness, tone: "violet" },
  { label: "Học sinh mới", value: "64", detail: "Trong tháng này", change: "+12,8%", icon: GraduationCap, tone: "amber" },
  { label: "Tỷ lệ hoạt động", value: "86%", detail: "So với tháng trước", change: "+5,1%", icon: UserRound, tone: "emerald" },
];

const enrollmentData = [42, 58, 49, 72, 65, 84, 78, 96, 88, 110, 104, 124];
const months = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"];

export function AdminOverviewDashboardPage() {
  const points = enrollmentData.map((value, index) => `${index * 72 + 18},${168 - value}`).join(" ");

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div>
          <span className={styles.eyebrow}>Tổng quan trung tâm</span>
          <h1>Dashboard</h1>
          <p>Theo dõi nhanh tình hình học sinh, nhân viên và hoạt động đào tạo trong trung tâm.</p>
        </div>
        <div className={styles.period}><span>Khoảng thời gian</span><strong>Năm 2026</strong></div>
      </section>

      <section className={styles.statsGrid}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return <article className={styles.statCard} key={stat.label}>
            <div className={`${styles.statIcon} ${styles[stat.tone]}`}><Icon size={20} /></div>
            <div className={styles.statHeading}><span>{stat.label}</span><em><ArrowUpRight size={13} /> {stat.change}</em></div>
            <strong>{stat.value}</strong>
            <small>{stat.detail}</small>
          </article>;
        })}
      </section>

      <section className={styles.mainGrid}>
        <article className={`${styles.panel} ${styles.enrollmentPanel}`}>
          <div className={styles.panelHeader}><div><h2>Học sinh đăng ký</h2><p>Số lượng đăng ký mới theo từng tháng</p></div><button>Năm 2026 ▾</button></div>
          <div className={styles.chartArea}>
            <div className={styles.yAxis}><span>120</span><span>80</span><span>40</span><span>0</span></div>
            <svg className={styles.lineChart} viewBox="0 0 810 190" preserveAspectRatio="none" role="img" aria-label="Biểu đồ học sinh đăng ký theo tháng">
              <line x1="0" y1="168" x2="810" y2="168" /><line x1="0" y1="128" x2="810" y2="128" /><line x1="0" y1="88" x2="810" y2="88" /><line x1="0" y1="48" x2="810" y2="48" />
              <polyline points={points} />
              {enrollmentData.map((value, index) => <circle key={months[index]} cx={index * 72 + 18} cy={168 - value} r="4" />)}
            </svg>
            <div className={styles.xAxis}>{months.map((month) => <span key={month}>{month}</span>)}</div>
          </div>
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHeader}><div><h2>Giới tính học sinh</h2><p>Phân bổ học sinh hiện tại</p></div></div>
          <div className={styles.donutLayout}><div className={`${styles.donut} ${styles.genderDonut}`}><strong>1.284</strong><span>Học sinh</span></div><div className={styles.legend}><span><i className={styles.male} />Nam <b>54%</b></span><span><i className={styles.female} />Nữ <b>46%</b></span></div></div>
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHeader}><div><h2>Cấp độ lớp học</h2><p>Phân bổ theo level</p></div></div>
          <div className={styles.donutLayout}><div className={`${styles.donut} ${styles.levelDonut}`}><strong>36</strong><span>Lớp học</span></div><div className={styles.legend}><span><i className={styles.foundation} />Foundation <b>38%</b></span><span><i className={styles.intermediate} />Intermediate <b>34%</b></span><span><i className={styles.advanced} />Advanced <b>28%</b></span></div></div>
        </article>

        <article className={`${styles.panel} ${styles.enrollmentSummary}`}><div className={styles.panelHeader}><div><h2>New enrollments</h2><p>So sánh với tháng trước</p></div><strong className={styles.summaryValue}>+12,8%</strong></div><div className={styles.summaryBars}><span style={{ height: "48%" }} /><span style={{ height: "62%" }} /><span style={{ height: "55%" }} /><span style={{ height: "78%" }} /><span style={{ height: "70%" }} /><span style={{ height: "94%" }} /></div><div className={styles.summaryLabels}><span>Tháng trước</span><span>Tháng này</span></div></article>
      </section>
    </div>
  );
}
