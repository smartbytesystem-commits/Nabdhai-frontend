import { useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { appointmentsApi } from "../../api/appointmentsApi";
import { useFetch } from "../../hooks/useFetch";
import { STATUS } from "../../utils/appointmentStatus";
import { extractApiError } from "../../utils/extractApiError";
import ErrorMessage from "../common/ErrorMessage";
import DoctorAppointmentCard from "./DoctorAppointmentCard";

const FILTERS = [
  {
    id: "active",
    label: "النشطة",
    match: (s) => s === STATUS.SCHEDULED || s === STATUS.IN_PROGRESS,
  },
  { id: "completed", label: "المكتملة", match: (s) => s === STATUS.COMPLETED },
  { id: "cancelled", label: "الملغاة", match: (s) => s === STATUS.CANCELLED },
  { id: "all", label: "الكل", match: () => true },
];

const sortKey = (a) =>
  `${a.appointmentDate ?? "9999-12-31"} ${a.appointmentTime ?? "00:00:00"}`;

export default function DoctorAppointments() {
  const { data, setData, loading, error, reload } = useFetch(
    appointmentsApi.getDoctorAppointments,
  );
  const [filterId, setFilterId] = useState("active");
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  const list = data ?? [];
  const current = FILTERS.find((f) => f.id === filterId);
  const direction =
    filterId === "completed" || filterId === "cancelled" ? -1 : 1;

  const visible = list
    .filter((a) => current.match(a.status))
    .sort((a, b) => {
      const aRank = a.status === STATUS.IN_PROGRESS ? 0 : 1;
      const bRank = b.status === STATUS.IN_PROGRESS ? 0 : 1;
      if (aRank !== bRank) return aRank - bRank;
      return direction * sortKey(a).localeCompare(sortKey(b));
    });

  const handleAction = async (appointment, newStatus) => {
    setActionError("");
    setBusyId(appointment.appointmentId);
    try {
      await appointmentsApi.updateStatus(appointment.appointmentId, newStatus);
      setData((prev) =>
        prev.map((a) =>
          a.appointmentId === appointment.appointmentId
            ? { ...a, status: newStatus }
            : a,
        ),
      );
    } catch (err) {
      setActionError(extractApiError(err));
      if (err.response?.status === 409) {
        try {
          setData(await appointmentsApi.getDoctorAppointments());
        } catch {
          // نترك القائمة كما هي
        }
      }
    } finally {
      setBusyId(null);
    }
  };

  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-2 py-10 text-gray-500"
      >
        <Loader2 className="size-5 animate-spin" />
        جاري تحميل مواعيدك...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3">
        <ErrorMessage>{error}</ErrorMessage>
        <button
          type="button"
          onClick={reload}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filterId === f.id}
              onClick={() => setFilterId(f.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                filterId === f.id
                  ? "bg-primary-600 text-white"
                  : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100"
              }`}
            >
              {f.label} ({list.filter((a) => f.match(a.status)).length})
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={reload}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
        >
          <RefreshCw className="size-4" />
          تحديث
        </button>
      </div>

      <ErrorMessage>{actionError}</ErrorMessage>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
          لا توجد مواعيد في هذا التصنيف.
        </p>
      ) : (
        <div className="space-y-3">
          {visible.map((appointment) => (
            <DoctorAppointmentCard
              key={appointment.appointmentId}
              appointment={appointment}
              busy={busyId === appointment.appointmentId}
              onAction={handleAction}
            />
          ))}
        </div>
      )}
    </div>
  );
}
