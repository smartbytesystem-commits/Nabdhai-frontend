import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import { useAuth } from "../../context/AuthContext";
import { extractApiError } from "../../utils/extractApiError";

export default function LoginForm() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="login-email"
        label="البريد الإلكتروني"
        type="email"
        name="email"
        dir="ltr"
        required
        value={form.email}
        onChange={handleChange}
      />
      <Input
        id="login-password"
        label="كلمة المرور"
        type="password"
        name="password"
        dir="ltr"
        required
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
        تسجيل الدخول
      </Button>
    </form>
  );
}
