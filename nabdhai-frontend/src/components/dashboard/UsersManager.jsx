import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { adminApi } from "../../api/adminApi";
import { useAuth } from "../../context/AuthContext";
import { extractApiError } from "../../utils/extractApiError";
import { formatDate } from "../../utils/formatters";
import { ROLE_LABELS } from "../../utils/constants";
import ErrorMessage from "../common/ErrorMessage";

const filters = [
  { id: "all", label: "الكل" },
  { id: "Patient", label: "المرضى" },
  { id: "Doctor", label: "الأطباء" },
  { id: "Admin", label: "المسؤولون" },
];

export default function UsersManager({ reloadKey }) {
  const { user: me } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    let ignore = false;

    adminApi
      .getUsers()
      .then((data) => {
        if (!ignore) {
          setUsers(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) setError(extractApiError(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [attempt, reloadKey]);

  const handleRetry = () => {
    setError("");
    setLoading(true);
    setAttempt((a) => a + 1);
  };

  const handleToggle = async (target) => {
    setActionError("");
    setBusyId(target.userId);
    try {
      await adminApi.updateUserStatus(target.userId, !target.isActive);
      setUsers((prev) =>
        prev.map((u) =>
          u.userId === target.userId ? { ...u, isActive: !u.isActive } : u,
        ),
      );
    } catch (err) {
      setActionError(extractApiError(err));
    } finally {
      setBusyId(null);
    }
  };

  const countFor = (id) =>
    id === "all" ? users.length : users.filter((u) => u.role === id).length;

  const visible =
    filter === "all" ? users : users.filter((u) => u.role === filter);

  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-2 py-10 text-gray-500"
      >
        <Loader2 className="size-5 animate-spin" />
        جاري تحميل المستخدمين...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3">
        <ErrorMessage>{error}</ErrorMessage>
        <button
          type="button"
          onClick={handleRetry}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === id
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100"
            }`}
          >
            {label} ({countFor(id)})
          </button>
        ))}
      </div>

      <ErrorMessage>{actionError}</ErrorMessage>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
          لا يوجد مستخدمون في هذا التصنيف.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 text-start font-semibold">المستخدم</th>
                <th className="px-4 py-3 text-start font-semibold">الهاتف</th>
                <th className="px-4 py-3 text-start font-semibold">الدور</th>
                <th className="px-4 py-3 text-start font-semibold">الحالة</th>
                <th className="px-4 py-3 text-start font-semibold">التسجيل</th>
                <th className="px-4 py-3 text-start font-semibold">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {visible.map((u) => {
                const isMe = u.userId === me.userId;
                return (
                  <tr key={u.userId}>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-gray-900">
                        {u.fullName}
                      </p>
                      <p dir="ltr" className="text-start text-xs text-gray-500">
                        {u.email}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <span dir="ltr">{u.phoneNumber}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        {ROLE_LABELS[u.role] ?? u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          u.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {u.isActive ? "نشط" : "موقوف"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {formatDate(u.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={isMe || busyId === u.userId}
                        onClick={() => handleToggle(u)}
                        title={isMe ? "لا يمكنك إيقاف حسابك الحالي" : undefined}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {busyId === u.userId
                          ? "..."
                          : u.isActive
                            ? "إيقاف"
                            : "تفعيل"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
