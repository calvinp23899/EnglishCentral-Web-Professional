import { useEffect, useState } from "react";
import { ArrowLeft, Edit3 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toastDanger } from "@/components/ui";
import { getAuthErrorMessage } from "@/features/public/auth/api/auth-api";
import { adminBranchesApi, type AdminBranch } from "../api/admin-branches-api";
import listStyles from "@/features/admin/students/pages/StudentListPage.module.scss";
import styles from "@/features/admin/students/pages/StudentCreatePage.module.scss";

export function BranchViewPage() {
  const { recordId } = useParams(); const [record, setRecord] = useState<AdminBranch | null>(null); const [loading, setLoading] = useState(true);
  useEffect(() => { if (!recordId) return; let mounted = true; adminBranchesApi.getById(recordId).then((result) => mounted && setRecord(result)).catch((error) => mounted && toastDanger(getAuthErrorMessage(error))).finally(() => mounted && setLoading(false)); return () => { mounted = false; }; }, [recordId]);
  return <div className={styles.page}><section className={styles.header}><div><Link className={styles.backLink} to="/admin/branches"><ArrowLeft size={16} /> Quay lại danh sách</Link><h1>Chi tiết cơ sở</h1></div>{record && <Link className={listStyles.createButton} to="/admin/branches"><Edit3 size={16} /> Chỉnh sửa</Link>}</section><section className={styles.panel}><div className={styles.panelHeader}><div><h2>Thông tin cơ sở</h2><p>Xem thông tin cơ sở chi nhánh đang lưu trong hệ thống.</p></div></div>{loading ? <p className={styles.accountState}>Đang tải thông tin cơ sở...</p> : record ? <div className={styles.formGrid}><label className={styles.field}><span>Mã cơ sở</span><input readOnly value={record.code} /></label><label className={styles.field}><span>Tên cơ sở</span><input readOnly value={record.name} /></label><label className={styles.field}><span>Địa chỉ</span><input readOnly value={record.address || "Chưa cập nhật"} /></label><label className={styles.field}><span>Số điện thoại</span><input readOnly value={record.phoneNumber || "Chưa cập nhật"} /></label><label className={styles.field}><span>Trạng thái</span><input readOnly value={record.isActive ? "Hoạt động" : "Ngừng hoạt động"} /></label></div> : <p className={styles.accountState}>Không tìm thấy cơ sở.</p>}</section></div>;
}
