import { type FormEvent, useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button, Container, Input, toastDanger, toastSuccess } from "@/components/ui";
import { getAuthErrorMessage } from "@/features/public/auth/api/auth-api";
import { contactApi } from "../contact-api";

import styles from "./ContactPage.module.scss";

const contactItems = [
  {
    icon: Phone,
    label: "Hotline",
    value: "0909 123 456",
  },
  {
    icon: Mail,
    label: "Email",
    value: "support@englishcentral.vn",
  },
  {
    icon: MapPin,
    label: "Địa chỉ",
    value: "123 Nguyễn Văn Cừ, Quận 5, TP.HCM",
  },
  {
    icon: Clock,
    label: "Giờ làm việc",
    value: "08:00 - 21:00 (Thứ 2 - Chủ nhật)",
  },
];

export function ContactPage() {
  const [form, setForm] = useState({ fullName: "", phoneNumber: "", email: "", target: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const fullName = form.fullName.trim();
    const phoneNumber = form.phoneNumber.trim();
    const email = form.email.trim();
    if (!fullName) return toastDanger("Vui lòng nhập họ và tên.");
    if (!phoneNumber) return toastDanger("Vui lòng nhập số điện thoại.");
    if (!/^\+?[0-9\s().-]{8,20}$/.test(phoneNumber)) {
      return toastDanger("Số điện thoại chưa đúng định dạng.");
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      return toastDanger("Email chưa đúng định dạng.");
    }

    const demandNote = [
      form.target.trim() && `Mục tiêu học: ${form.target.trim()}`,
      form.message.trim() && `Tin nhắn: ${form.message.trim()}`,
    ].filter(Boolean).join("\n");

    setIsSubmitting(true);
    try {
      await contactApi.createLead({ fullName, phoneNumber, email: email || null, leadSourceId: 1, demandNote: demandNote || null });
      setForm({ fullName: "", phoneNumber: "", email: "", target: "", message: "" });
      toastSuccess("Gửi yêu cầu thành công. English Central sẽ liên hệ với bạn sớm nhất.");
    } catch (error) {
      toastDanger(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Container>
          <span>Liên hệ</span>
          <h1>Liên hệ với English Central</h1>
          <p>
            Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ bạn lựa chọn lộ trình học
            phù hợp nhất.
          </p>
        </Container>
      </section>

      <section className={styles.content}>
        <Container className={styles.grid}>
          <div className={styles.infoSection}>
            <div className={styles.infoCard}>
              <h3>Thông tin liên hệ</h3>

              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div className={styles.infoItem} key={item.label}>
                    <span className={styles.infoIcon}>
                      <Icon size={22} strokeWidth={2.2} />
                    </span>
                    <span className={styles.infoText}>
                      <strong>{item.label}</strong>
                      <span>{item.value}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            <div className={styles.mapPlaceholder}>
              <span>Bản đồ trung tâm</span>
            </div>
          </div>

          <div className={styles.formCard}>
            <h3>Đăng ký tư vấn</h3>

            <form className={styles.form} onSubmit={handleSubmit}>
              <Input value={form.fullName} onChange={(event) => updateField("fullName", event.target.value)} placeholder="Họ và tên" required autoComplete="name" />
              <Input value={form.phoneNumber} onChange={(event) => updateField("phoneNumber", event.target.value)} placeholder="Số điện thoại" required inputMode="tel" autoComplete="tel" />
              <Input value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="Email" type="email" autoComplete="email" />
              <Input value={form.target} onChange={(event) => updateField("target", event.target.value)} placeholder="Mục tiêu học (IELTS, TOEIC...)" />
              <textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} placeholder="Tin nhắn của bạn" rows={5} />

              <Button fullWidth size="lg" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Đang gửi yêu cầu..." : "Gửi yêu cầu tư vấn"}
              </Button>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
