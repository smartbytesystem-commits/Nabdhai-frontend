import { CalendarDays, Clock, Timer, UserRound } from "lucide-react";
import { APPOINTMENT_STATUS, STATUS } from "../../utils/appointmentStatus";
import {
  formatDateOnly,
  formatTime,
  todayString,
} from "../../utils/formatters";
import Button from "../common/Button";

export default function DoctorAppointmentCard({ appointment, busy, onAction }) {
  const status = APPOINTMENT_STATUS[appointment.status];
  const isToday = appointment.appointmentDate === todayString();

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
            <UserRound className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-bold text-gray-900">
              {appointment.patientName}
            </p>
            <p className="text-sm text-primary-700">
              {appointment.specialtyName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isToday && (
            <span className="rounded-full bg-primary-600 px-2.5 py-1 text-xs font-semibold text-white">
              اليوم
            </span>
          )}
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              status?.badge ?? "bg-gray-100 text-gray-700"
            }`}
          >
            {status?.label ?? "—"}
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
        {appointment.appointmentDate && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" />
            {formatDateOnly(appointment.appointmentDate)}
          </span>
        )}
        {appointment.appointmentTime && (
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" />
            {formatTime(appointment.appointmentTime)}
          </span>
        )}
        {appointment.durationMinutes > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <Timer className="size-4" />
            {appointment.durationMinutes} دقيقة
          </span>
        )}
      </div>

      {appointment.status === STATUS.SCHEDULED && (
        <div className="mt-4">
          <Button
            type="button"
            loading={busy}
            onClick={() => onAction(appointment, STATUS.IN_PROGRESS)}
          >
            بدء الاستشارة
          </Button>
        </div>
      )}

      {appointment.status === STATUS.IN_PROGRESS && (
        <div className="mt-4">
          <Button
            type="button"
            loading={busy}
            onClick={() => onAction(appointment, STATUS.COMPLETED)}
          >
            إنهاء الاستشارة
          </Button>
        </div>
      )}
    </div>
  );
}
