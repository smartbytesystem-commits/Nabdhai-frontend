import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import { useAuth } from "../../context/AuthContext";
import { extractApiError } from "../../utils/extractApiError";

export default function RegisterForm() {
  const { register } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    age: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register({ ...form, age: form.age ? Number(form.age) : null });
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="reg-name"
        label="الاسم بالكامل"
        name="fullName"
        required
        maxLength={100}
        value={form.fullName}
        onChange={handleChange}
      />
      <Input
        id="reg-email"
        label="البريد الإلكتروني"
        type="email"
        name="email"
        dir="ltr"
        required
        value={form.email}
        onChange={handleChange}
      />
      <Input
        id="reg-phone"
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
        id="reg-age"
        label="العمر "
        type="number"
        name="age"
        dir="ltr"
        min={1}
        max={120}
        value={form.age}
        onChange={handleChange}
      />
      <Input
        id="reg-password"
        label="كلمة المرور (6 أحرف على الأقل)"
        type="password"
        name="password"
        dir="ltr"
        required
        minLength={6}
        value={form.password}
        onChange={handleChange}
      />

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <Button type="submit" loading={loading} className="w-full">
        إنشاء حساب
      </Button>
    </form>
  );
}
