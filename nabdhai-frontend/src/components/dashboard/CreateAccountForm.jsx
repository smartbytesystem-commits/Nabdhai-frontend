import { useState } from "react";
import { adminApi } from "../../api/adminApi";
import { extractApiError } from "../../utils/extractApiError";
import Button from "../common/Button";
import ErrorMessage from "../common/ErrorMessage";
import Input from "../common/Input";
import Textarea from "../common/Textarea";
import SpecialtySelect from "../dashboard/SpecialtySelect";

const emptyForm = {
  fullName: "",
  email: "",
  phoneNumber: "",
  password: "",
  specialtyId: "",
  bio: "",
};

export default function CreateAccountForm({ kind, onSuccess, onCancel }) {
  const isDoctor = kind === "doctor";
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const base = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        phoneNumber: form.phoneNumber.trim(),
      };

      const result = isDoctor
        ? await adminApi.createDoctor({
            ...base,
            specialtyId: Number(form.specialtyId),
            bio: form.bio.trim() || null,
          })
        : await adminApi.createAdmin(base);

      onSuccess(result);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="acc-name"
        label="الاسم بالكامل"
        name="fullName"
        required
        maxLength={100}
        autoFocus
        value={form.fullName}
        onChange={handleChange}
      />
      <Input
        id="acc-email"
        label="البريد الإلكتروني"
        type="email"
        name="email"
        dir="ltr"
        required
        value={form.email}
        onChange={handleChange}
      />
      <Input
        id="acc-phone"
        label="رقم الهاتف"
        type="tel"
        name="phoneNumber"
        dir="ltr"
        required
        maxLength={20}
        value={form.phoneNumber}
        onChange={handleChange}
      />
      <Input
        id="acc-password"
        label="كلمة المرور (6 أحرف على الأقل)"
        type="password"
        name="password"
        dir="ltr"
        required
        minLength={6}
        value={form.password}
        onChange={handleChange}
      />

      {isDoctor && (
        <>
          {/* مؤقت: يتحول إلى قائمة اختيار عند وصول endpoint التخصصات */}
          {
            /* <Input
            id="acc-specialty"
            label="رقم التخصص"
            type="number"
            name="specialtyId"
            dir="ltr"
            required
            min={1}
            value={form.specialtyId}
            onChange={handleChange}
          /> */ <SpecialtySelect
              value={form.specialtyId}
              onChange={handleChange}
            />
          }

          <Textarea
            id="acc-bio"
            label="نبذة عن الطبيب (اختياري)"
            name="bio"
            rows={3}
            value={form.bio}
            onChange={handleChange}
          />
        </>
      )}

      <ErrorMessage>{error}</ErrorMessage>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={loading}>
          إنشاء الحساب
        </Button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}
