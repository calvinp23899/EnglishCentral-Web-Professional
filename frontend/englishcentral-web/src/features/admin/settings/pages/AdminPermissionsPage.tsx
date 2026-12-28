import { Check, Pencil, Plus, Search, Save, ShieldCheck, UsersRound, X } from "lucide-react";
import { useState } from "react";

import { SidePanel, toastSuccess } from "@/components/ui";

import styles from "./AdminPermissionsPage.module.scss";

type PermissionKey = "view" | "create" | "edit" | "delete";
type PermissionMap = Record<PermissionKey, boolean>;

const defaultRoles = [
  { name: "Super Admin", description: "Toàn quyền hệ thống", members: 1, color: "green" },
  { name: "Branch Manager", description: "Quản lý theo cơ sở", members: 12, color: "blue" },
  { name: "Academic Manager", description: "Quản lý đào tạo", members: 5, color: "purple" },
  { name: "Teacher", description: "Giảng dạy và lớp của tôi", members: 18, color: "orange" },
];

const modules = ["Dashboard", "Cơ sở chi nhánh", "Phòng học", "Học viên", "Nhân viên", "Lớp học", "Tài chính"];

const defaultPermissions: PermissionMap = { view: true, create: true, edit: true, delete: false };

const initialPermissions: Record<string, Record<string, PermissionMap>> = Object.fromEntries(
  defaultRoles.map((role) => [role.name, Object.fromEntries(modules.map((module) => [module, { ...defaultPermissions }]))]),
);

export function AdminPermissionsPage() {
  const [roles, setRoles] = useState(defaultRoles);
  const [selectedRole, setSelectedRole] = useState(defaultRoles[1].name);
  const [permissions, setPermissions] = useState(initialPermissions);
  const [roleSearch, setRoleSearch] = useState("");
  const [isRolePanelOpen, setIsRolePanelOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleError, setNewRoleError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const selectedPermissions = permissions[selectedRole];
  const filteredRoles = roles.filter((role) =>
    `${role.name} ${role.description}`.toLowerCase().includes(roleSearch.trim().toLowerCase()),
  );

  const togglePermission = (module: string, permission: PermissionKey) => {
    setPermissions((current) => ({
      ...current,
      [selectedRole]: {
        ...current[selectedRole],
        [module]: {
          ...current[selectedRole][module],
          [permission]: !current[selectedRole][module][permission],
        },
      },
    }));
  };

  const savePermissions = () => {
    toastSuccess(`Đã lưu quyền cho nhóm ${selectedRole}.`);
    setIsEditing(false);
  };

  const addRole = () => {
    const name = newRoleName.trim();
    if (!name) {
      setNewRoleError("Vui lòng nhập tên vai trò.");
      return;
    }
    if (roles.some((role) => role.name.toLowerCase() === name.toLowerCase())) {
      setNewRoleError("Vai trò này đã tồn tại.");
      return;
    }
    const newRole = { name, description: "Nhóm quyền tùy chỉnh", members: 0, color: "blue" };
    setRoles((current) => [...current, newRole]);
    setPermissions((current) => ({ ...current, [name]: Object.fromEntries(modules.map((module) => [module, { ...defaultPermissions }])) }));
    setSelectedRole(name);
    setIsEditing(false);
    setNewRoleName("");
    setNewRoleError("");
    setIsRolePanelOpen(false);
    toastSuccess(`Đã thêm vai trò ${name}.`);
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroIcon}><ShieldCheck aria-hidden="true" size={25} /></div>
        <span>ADMIN MODULE</span>
        <h1>Phân quyền</h1>
        <p>Quản lý vai trò, quyền truy cập và phạm vi thao tác trong hệ thống.</p>
      </section>

      <section className={styles.summaryGrid} aria-label="Tổng quan phân quyền">
        <article className={styles.summaryCard}>
          <div className={styles.summaryIcon}><UsersRound aria-hidden="true" size={20} /></div>
          <div><strong>8</strong><span>Nhóm quyền</span></div>
        </article>
        <article className={styles.summaryCard}>
          <div className={styles.summaryIcon}><ShieldCheck aria-hidden="true" size={20} /></div>
          <div><strong>42</strong><span>Quyền hệ thống</span></div>
        </article>
        <article className={styles.summaryCard}>
          <div className={styles.summaryIcon}><Check aria-hidden="true" size={20} /></div>
          <div><strong>36</strong><span>Người dùng đã gán quyền</span></div>
        </article>
      </section>

      <section className={styles.card}>
        <div className={styles.sectionHeader}>
          <div><h2>Danh sách nhóm quyền</h2><p>Chọn nhóm quyền để xem và cấu hình quyền tương ứng.</p></div>
          <div className={styles.roleHeaderActions}><span className={styles.countBadge}>{roles.length} nhóm quyền</span><button className={styles.addRoleButton} type="button" onClick={() => { setNewRoleError(""); setIsRolePanelOpen(true); }}><Plus aria-hidden="true" size={16} /> Thêm nhóm quyền</button></div>
        </div>
        <label className={styles.searchBox}>
          <Search aria-hidden="true" size={17} />
          <input
            value={roleSearch}
            onChange={(event) => setRoleSearch(event.target.value)}
            placeholder="Tìm theo tên vai trò..."
            aria-label="Tìm vai trò"
          />
        </label>
        <div className={`${styles.roleGrid} ${roles.length > 8 ? styles.roleGridScrollable : ""}`}>
          {filteredRoles.map((role) => (
            <button
              className={`${styles.roleCard} ${selectedRole === role.name ? styles.roleCardActive : ""}`}
              key={role.name}
              type="button"
              onClick={() => { setSelectedRole(role.name); setIsEditing(false); }}
            >
              <span className={`${styles.roleDot} ${styles[role.color]}`} />
              <span className={styles.roleContent}><strong>{role.name}</strong><small>{role.description}</small></span>
              <span className={styles.memberBadge}>{role.members} thành viên</span>
            </button>
          ))}
          {filteredRoles.length === 0 && <p className={styles.emptyRoles}>Không tìm thấy vai trò phù hợp.</p>}
        </div>
      </section>

      <SidePanel isOpen={isRolePanelOpen} title="Thêm nhóm quyền" description="Tạo một nhóm quyền mới trong hệ thống." onClose={() => setIsRolePanelOpen(false)} footer={<div className={styles.panelActions}><button className={styles.secondaryButton} type="button" onClick={() => setIsRolePanelOpen(false)}>Hủy</button><button className={styles.primaryButton} type="button" onClick={addRole}>Thêm nhóm quyền</button></div>}>
        <label className={styles.roleField}><span>Tên nhóm quyền <em>*</em></span><input autoFocus value={newRoleName} onChange={(event) => { setNewRoleName(event.target.value); setNewRoleError(""); }} placeholder="Nhập tên nhóm quyền" />{newRoleError && <small>{newRoleError}</small>}</label>
      </SidePanel>

      <section className={styles.card}>
        <div className={styles.sectionHeader}>
          <div><h2>Cấu hình quyền: {selectedRole}</h2><p>{isEditing ? "Chọn module và phạm vi thao tác được phép sử dụng." : "Đang xem quyền được cấp cho nhóm này."}</p></div>
          <div className={styles.permissionHeaderActions}>{isEditing ? <span className={styles.editingBadge}>Đang chỉnh sửa</span> : <span className={styles.viewingBadge}>Đang xem</span>}{!isEditing && <button className={styles.editButton} type="button" onClick={() => setIsEditing(true)}><Pencil aria-hidden="true" size={15} /> Chỉnh sửa</button>}</div>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.permissionTable}>
            <thead><tr><th>Module</th><th>Xem</th><th>Thêm</th><th>Sửa</th><th>Xóa</th></tr></thead>
            <tbody>{modules.map((module) => <tr key={module}>
              <th scope="row">{module}</th>
              {(["view", "create", "edit", "delete"] as PermissionKey[]).map((permission) => (
                <td key={permission}><label className={`${styles.checkbox} ${!isEditing ? styles.checkboxDisabled : ""}`}><input type="checkbox" disabled={!isEditing} checked={selectedPermissions[module][permission]} onChange={() => togglePermission(module, permission)} /><span /></label></td>
              ))}
            </tr>)}</tbody>
          </table>
        </div>
        {isEditing && <div className={styles.actions}><button className={styles.secondaryButton} type="button" onClick={() => setIsEditing(false)}><X aria-hidden="true" size={16} /> Hủy</button><button className={styles.primaryButton} type="button" onClick={savePermissions}><Save aria-hidden="true" size={16} /> Lưu thay đổi</button></div>}
      </section>
    </div>
  );
}
