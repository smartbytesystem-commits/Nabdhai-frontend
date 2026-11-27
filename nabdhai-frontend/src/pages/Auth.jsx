import { useState } from "react";
import { HeartPulse } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import { DASHBOARD_BY_ROLE } from "../utils/constants";
import { Navigate, useLocation, useSearchParams } from "react-router-dom";

// const [searchParams] = useSearchParams();
// const expired = searchParams.get("expired") === "1";

const tabs = [
  { id: "login", label: "تسجيل الدخول" },
  { id: "register", label: "إنشاء حساب" },
];

export default function Auth() {
  const [searchParams] = useSearchParams();
  const expired = searchParams.get("expired") === "1";

  const [mode, setMode] = useState(
    searchParams.get("mode") === "register" ? "register" : "login",
  );
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const from = location.state?.from;

  if (isAuthenticated) {
    const target =
      user.role === "Patient" && from ? from : DASHBOARD_BY_ROLE[user.role];
    return <Navigate to={target} replace />;
  }

  return (
    <div className="mx-auto max-w-md py-6">
      {expired && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-amber-50 p-3 text-center text-sm text-amber-900"
        >
          انتهت جلستك، يرجى تسجيل الدخول من جديد.
        </p>
      )}
      <div className="mb-6 text-center">
        <HeartPulse className="mx-auto size-10 text-primary-600" />
        <h1 className="mt-2 text-2xl font-bold text-gray-900">
          مرحباً بك في نبض
        </h1>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div role="tablist" className="mb-6 flex rounded-lg bg-gray-100 p-1">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition-colors ${
                mode === id
                  ? "bg-white text-primary-700 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === "login" ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
}
