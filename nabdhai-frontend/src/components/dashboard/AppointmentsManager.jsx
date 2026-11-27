import { useEffect, useState } from "react";
import { appointmentsApi } from "../../api/appointmentsApi";
import {
  APPOINTMENT_STATUS,
  appointmentStatusLabels,
  appointmentStatusStyles,
} from "../../utils/constants";
import { formatDate, formatTime } from "../../utils/formatters";
import getErrorMessage from "../../utils/getErrorMessage";
import StatusBadge from "../common/StatusBadge";
import RescheduleModal from "./RescheduleModal";
import { canReschedule } from "../../utils/appointmentStatus";

const canCancel = (status) =>
  status === APPOINTMENT_STATUS.REQUEST ||
  status === APPOINTMENT_STATUS.SCHEDULED;

export default function AppointmentsManager() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [reloadKey, setReloadKey] = useState(0);
  const [cancellingId, setCancellingId] = useState(null);
  const [toReschedule, setToReschedule] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    appointmentsApi
      .getAll()
      .then((data) => {
        if (!cancelled) setAppointments(data);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const handleCancel = async (appointment) => {
    if (!window.confirm("هل أنت متأكد من إلغاء هذا الموعد؟")) return;

    setError("");
    setNotice("");
    setCancellingId(appointment.appointmentId);

    try {
      await appointmentsApi.adminCancel(appointment.appointmentId);
      setNotice(
        "تم إلغاء الموعد. سيظهر إشعار الإلغاء في تبويب الإشعارات لإرساله للمريض.",
      );
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setCancellingId(null);
    }
  };

  const visible = appointments
    .filter((a) => statusFilter === "all" || a.status === Number(statusFilter))
    .sort((a, b) => b.appointmentId - a.appointmentId);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label
            htmlFor="statusFilter"
            className="mb-1 block text-sm font-semibold text-gray-700"
          >
            الحالة
          </label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          >
            <option value="all">كل الحالات</option>
            {Object.entries(appointmentStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => setReloadKey((k) => k + 1)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          تحديث
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className="rounded-lg bg-green-50 p-3 text-sm text-green-800"
        >
          {notice}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-start font-semibold">#</th>
              <th className="px-4 py-3 text-start font-semibold">التخصص</th>
              <th className="px-4 py-3 text-start font-semibold">الطبيب</th>
              <th className="px-4 py-3 text-start font-semibold">التاريخ</th>
              <th className="px-4 py-3 text-start font-semibold">الوقت</th>
              <th className="px-4 py-3 text-start font-semibold">الحالة</th>
              <th className="px-4 py-3 text-start font-semibold">إجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading && (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  جارٍ التحميل...
                </td>
              </tr>
            )}

            {!loading && visible.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  لا توجد مواعيد.
                </td>
              </tr>
            )}

            {!loading &&
              visible.map((a) => (
                <tr key={a.appointmentId}>
                  <td className="px-4 py-3">{a.appointmentId}</td>
                  <td className="px-4 py-3">{a.specialtyName || "—"}</td>
                  <td className="px-4 py-3">{a.doctorName || "—"}</td>
                  <td className="px-4 py-3">{formatDate(a.appointmentDate)}</td>
                  <td className="px-4 py-3">{formatTime(a.appointmentTime)}</td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      label={appointmentStatusLabels[a.status]}
                      className={appointmentStatusStyles[a.status]}
                    />
                  </td>
                  <td className="px-4 py-3">
                    {canCancel(a.status) && (
                      <button
                        type="button"
                        onClick={() => handleCancel(a)}
                        disabled={cancellingId === a.appointmentId}
                        className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {cancellingId === a.appointmentId
                          ? "جارٍ الإلغاء..."
                          : "إلغاء"}
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {canReschedule(a.status) && (
                      <button
                        type="button"
                        onClick={() => setToReschedule(a)}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                      >
                        إعادة جدولة
                      </button>
                    )}
                  </td>
                  {toReschedule && (
                    <RescheduleModal
                      appointment={toReschedule}
                      onClose={() => setToReschedule(null)}
                      onSaved={() => {
                        setToReschedule(null);
                        reload(); // ← دالتك التي تعيد جلب قائمة المواعيد
                      }}
                    />
                  )}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
