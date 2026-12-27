import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Edit3, Plus, Save, Trash2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { ConfirmModal, ErrorMessage, SidePanel, toastDanger, toastSuccess } from "@/components/ui";
import { adminRoomsApi, type RoomAsset, type RoomAssetPayload, type RoomFormPayload } from "@/features/admin/rooms/api/admin-rooms-api";
import { adminBranchesApi, type AdminBranch } from "@/features/admin/rooms/api/admin-branches-api";
import styles from "@/features/admin/students/pages/StudentCreatePage.module.scss";
import listStyles from "@/features/admin/students/pages/StudentListPage.module.scss";
import toolbarStyles from "@/features/admin/teachers/pages/TeacherListPage.module.scss";
import { getAuthErrorMessage } from "@/features/public/auth/api/auth-api";

type Props = {
  mode: "create" | "edit";
};

type FormState = {
  branchId: string;
  name: string;
  capacity: string;
  building: string;
  floor: string;
  isActive: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  branchId: "",
  name: "",
  capacity: "1",
  building: "",
  floor: "",
  isActive: true,
};

export function RoomFormPage({ mode }: Props) {
  const navigate = useNavigate();
  const { recordId } = useParams();
  const isEditMode = mode === "edit";
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(isEditMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [branches, setBranches] = useState<AdminBranch[]>([]);
  const [assets, setAssets] = useState<RoomAsset[]>([]);
  const [assetPanelOpen, setAssetPanelOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<RoomAsset | null>(null);
  const [assetForm, setAssetForm] = useState<RoomAssetPayload>({ name: "", quantity: 1, notes: "" });
  const [assetSaving, setAssetSaving] = useState(false);
  const [deletingAsset, setDeletingAsset] = useState<RoomAsset | null>(null);

  useEffect(() => {
    adminBranchesApi.getList().then((result) => setBranches(result.items ?? [])).catch((error) => toastDanger(getAuthErrorMessage(error)));
  }, []);

  useEffect(() => {
    if (!isEditMode || !recordId) {
      return;
    }

    let isMounted = true;

    adminRoomsApi
      .getById(recordId)
      .then((record) => {
        if (!isMounted) {
          return;
        }

        setForm({
          branchId: record.branchId == null ? "" : String(record.branchId),
          name: record.name,
          capacity: String(record.capacity),
          building: record.building ?? "",
          floor: record.floor === null || record.floor === undefined ? "" : String(record.floor),
          isActive: record.isActive,
        });
      })
      .catch((error) => {
        if (isMounted) {
          toastDanger(getAuthErrorMessage(error));
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isEditMode, recordId]);

  useEffect(() => {
    if (!isEditMode || !recordId) return;
    adminRoomsApi.getAssets(recordId).then(setAssets).catch((error) => toastDanger(getAuthErrorMessage(error)));
  }, [isEditMode, recordId]);

  const updateField = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((currentForm) => ({ ...currentForm, [key]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [key]: undefined }));
  };

  const validate = () => {
    const nextErrors: FormErrors = {};
    const capacity = Number(form.capacity);
    const floor = form.floor ? Number(form.floor) : null;

    if (!form.branchId) {
      nextErrors.branchId = "Vui lòng chọn cơ sở.";
    }

    if (!form.name.trim()) {
      nextErrors.name = "Vui lòng nhập tên phòng.";
    } else if (form.name.trim().length > 255) {
      nextErrors.name = "Tên phòng không được vượt quá 255 ký tự.";
    }

    if (!Number.isFinite(capacity) || capacity < 1) {
      nextErrors.capacity = "Sức chứa phải lớn hơn 0.";
    }

    if (floor !== null && (!Number.isFinite(floor) || floor < 0)) {
      nextErrors.floor = "Tầng phải là số không âm.";
    }

    if (form.building.trim().length > 255) {
      nextErrors.building = "Tòa nhà không được vượt quá 255 ký tự.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate() || isSubmitting) {
      return;
    }

    const payload: RoomFormPayload = {
      branchId: form.branchId ? Number(form.branchId) : null,
      name: form.name.trim(),
      capacity: Number(form.capacity),
      building: form.building.trim() || null,
      floor: form.floor ? Number(form.floor) : null,
      isActive: form.isActive,
    };

    setIsSubmitting(true);

    try {
      if (isEditMode && recordId) {
        await adminRoomsApi.update(recordId, { ...payload, id: Number(recordId) });
        toastSuccess("Cập nhật phòng học thành công.");
      } else {
        await adminRoomsApi.create(payload);
        toastSuccess("Tạo phòng học thành công.");
      }

      navigate("/admin/rooms");
    } catch (error) {
      toastDanger(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const saveAsset = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!recordId || assetSaving || !assetForm.name.trim() || assetForm.quantity < 1) return;
    setAssetSaving(true);
    try {
      const payload = { ...assetForm, name: assetForm.name.trim(), notes: assetForm.notes?.trim() || null };
      if (editingAsset) {
        await adminRoomsApi.updateAsset(recordId, editingAsset.id, payload);
        toastSuccess("Cập nhật dụng cụ thành công.");
      } else {
        await adminRoomsApi.createAsset(recordId, payload);
        toastSuccess("Thêm dụng cụ thành công.");
      }
      setAssetPanelOpen(false);
      setEditingAsset(null);
      setAssetForm({ name: "", quantity: 1, notes: "" });
      setAssets(await adminRoomsApi.getAssets(recordId));
    } catch (error) {
      toastDanger(getAuthErrorMessage(error));
    } finally {
      setAssetSaving(false);
    }
  };

  const deleteAsset = async () => {
    if (!recordId || !deletingAsset) return;
    try {
      await adminRoomsApi.deleteAsset(recordId, deletingAsset.id);
      toastSuccess("Xóa dụng cụ thành công.");
      setDeletingAsset(null);
      setAssets(await adminRoomsApi.getAssets(recordId));
    } catch (error) {
      toastDanger(getAuthErrorMessage(error));
    }
  };

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div>
          <Link className={styles.backLink} to="/admin/rooms">
            <ArrowLeft aria-hidden="true" size={16} />
            Quay lại danh sách
          </Link>
          <h1>{isEditMode ? "Chỉnh sửa phòng học" : "Tạo phòng học"}</h1>
        </div>
      </section>

      <form className={styles.panel} onSubmit={handleSubmit}>
        <div className={styles.panelHeader}>
          <div>
            <h2>Thông tin phòng học</h2>
            <p>{isEditMode ? "Cập nhật thông tin phòng học." : "Nhập thông tin phòng học mới để sử dụng khi tạo lớp."}</p>
             </div>
          </div>

        {isLoading ? (
          <p className={styles.accountState}>Đang tải thông tin phòng học...</p>
        ) : (
          <div className={styles.formGrid}>
            <label className={styles.field}><span>Cơ sở <em className={styles.requiredMark}>*</em></span><select aria-describedby="room-branch-error" value={form.branchId} onChange={(event) => updateField("branchId", event.target.value)}><option value="">Chọn cơ sở</option>{branches.map((branch) => <option key={branch.id} value={branch.id}>{branch.name} ({branch.code})</option>)}</select><ErrorMessage id="room-branch-error" message={errors.branchId} /></label>
            <label className={styles.field}>
              <span>Tên phòng <em className={styles.requiredMark}>*</em></span>
              <input aria-describedby="room-name-error" value={form.name} onChange={(event) => updateField("name", event.target.value)} />
              <ErrorMessage id="room-name-error" message={errors.name} />
            </label>

            <label className={styles.field}>
              <span>Sức chứa <em className={styles.requiredMark}>*</em></span>
              <input aria-describedby="room-capacity-error" inputMode="numeric" value={form.capacity} onChange={(event) => updateField("capacity", event.target.value.replace(/[^\d]/g, ""))} />
              <ErrorMessage id="room-capacity-error" message={errors.capacity} />
            </label>

            <label className={styles.field}>
              <span>Tầng</span>
              <input aria-describedby="room-floor-error" inputMode="numeric" value={form.floor} onChange={(event) => updateField("floor", event.target.value.replace(/[^\d]/g, ""))} />
              <ErrorMessage id="room-floor-error" message={errors.floor} />
            </label>

            <label className={styles.field}>
              <span>Trạng thái <em className={styles.requiredMark}>*</em></span>
              <select value={String(form.isActive)} onChange={(event) => updateField("isActive", event.target.value === "true")}>
                <option value="true">Hoạt động</option>
                <option value="false">Ngừng hoạt động</option>
              </select>
            </label>
          </div>
         )}

        <div className={styles.formActions}>
          <button className={styles.secondaryButton} type="button" onClick={() => navigate("/admin/rooms")}>Hủy</button>
          <button type="submit" disabled={isLoading || isSubmitting}>
            <Save aria-hidden="true" size={16} />
            {isSubmitting ? "Đang lưu..." : "Lưu phòng học"}
          </button>
        </div>
      </form>

      {isEditMode && recordId && (
          <section className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h2>Dụng cụ phòng học</h2>
                <p>Quản lý các thiết bị và dụng cụ đang có trong phòng.</p>
         </div>
              <button className={listStyles.createButton} type="button" onClick={() => { setEditingAsset(null); setAssetForm({ name: "", quantity: 1, notes: "" }); setAssetPanelOpen(true); }}>
                <Plus aria-hidden="true" size={16} /> Thêm dụng cụ
              </button>
       </div>
            <div className={listStyles.tableScroll}>
              <table className={listStyles.table}>
                <thead><tr><th>Tên dụng cụ</th><th>Số lượng</th><th>Ghi chú</th><th>Action</th></tr></thead>
                <tbody>{assets.map((asset) => <tr key={asset.id}><td>{asset.name}</td><td>{asset.quantity}</td><td>{asset.notes || "-"}</td><td><div className={listStyles.actions}><button type="button" title="Chỉnh sửa" onClick={() => { setEditingAsset(asset); setAssetForm({ name: asset.name, quantity: asset.quantity, notes: asset.notes ?? "" }); setAssetPanelOpen(true); }}><Edit3 size={16} /></button><button className={listStyles.deleteAction} type="button" title="Xóa" onClick={() => setDeletingAsset(asset)}><Trash2 size={16} /></button></div></td></tr>)}</tbody>
              </table>
              {!assets.length && <div className={listStyles.emptyState}>Chưa có dụng cụ phòng học.</div>}
            </div>
          </section>
        )}

      <SidePanel isOpen={assetPanelOpen} title={editingAsset ? "Chỉnh sửa dụng cụ" : "Thêm dụng cụ phòng học"} description="Thông tin dụng cụ trong phòng học." onClose={() => setAssetPanelOpen(false)} footer={null}>
        <form className={toolbarStyles.panelForm} onSubmit={saveAsset}>
          <label><span>Tên dụng cụ *</span><input required maxLength={255} value={assetForm.name} onChange={(event) => setAssetForm((current) => ({ ...current, name: event.target.value }))} /></label>
          <label><span>Số lượng *</span><input required min={1} type="number" value={assetForm.quantity} onChange={(event) => setAssetForm((current) => ({ ...current, quantity: Number(event.target.value) }))} /></label>
          <label><span>Ghi chú</span><textarea value={assetForm.notes ?? ""} onChange={(event) => setAssetForm((current) => ({ ...current, notes: event.target.value }))} /></label>
          <div className={toolbarStyles.panelActions}><button type="button" onClick={() => setAssetPanelOpen(false)}>Hủy</button><button type="submit" disabled={assetSaving}>{assetSaving ? "Đang lưu..." : "Lưu"}</button></div>
        </form>
      </SidePanel>
      <ConfirmModal isOpen={Boolean(deletingAsset)} title="Xóa dụng cụ" description={`Bạn có chắc muốn xóa dụng cụ ${deletingAsset?.name ?? "này"}?`} confirmText="Xóa" cancelText="Hủy" onConfirm={deleteAsset} onCancel={() => setDeletingAsset(null)} />
    </div>
  );
}
