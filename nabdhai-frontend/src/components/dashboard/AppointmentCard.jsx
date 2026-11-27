// import { CalendarDays, Clock } from "lucide-react";
// import {
//   APPOINTMENT_STATUS_LABELS,
//   PERIOD_LABELS,
// } from "../../utils/constants";
// import { formatDateOnly } from "../../utils/formatters";

// const statusStyles = {
//   1: "bg-sky-100 text-sky-800",
//   2: "bg-violet-100 text-violet-800",
//   3: "bg-gray-100 text-gray-700",
// };

// export default function AppointmentCard({ appointment, onCancel }) {
//   const canCancel = appointment.status === 1;

//   return (
//     <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
//       <div className="flex flex-wrap items-start justify-between gap-3">
//         <div className="min-w-0">
//           <p className="font-bold text-gray-900">{appointment.doctorName}</p>
//           <p className="text-sm text-primary-700">
//             {appointment.specialtyName}
//           </p>
//         </div>
//         <span
//           className={`rounded-full px-3 py-1 text-xs font-semibold ${
//             statusStyles[appointment.status] ?? "bg-gray-100 text-gray-700"
//           }`}
//         >
//           {APPOINTMENT_STATUS_LABELS[appointment.status] ?? "—"}
//         </span>
//       </div>

//       <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
//         <span className="inline-flex items-center gap-1.5">
//           <CalendarDays className="size-4" />
//           {formatDateOnly(appointment.appointmentDate)}
//         </span>
//         <span className="inline-flex items-center gap-1.5">
//           <Clock className="size-4" />
//           {PERIOD_LABELS[appointment.period]}
//         </span>
//       </div>

//       {appointment.complaint && (
//         <p className="mt-3 line-clamp-2 text-sm text-gray-500">
//           {appointment.complaint}
//         </p>
//       )}

//       {canCancel && (
//         <div className="mt-4">
//           <button
//             type="button"
//             onClick={() => onCancel(appointment)}
//             className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
//           >
//             إلغاء الموعد
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

import { CalendarDays, Clock } from "lucide-react";
import {
  APPOINTMENT_STATUS,
  STATUS,
  canPatientCancel,
} from "../../utils/appointmentStatus";
import { formatDateOnly, formatTime } from "../../utils/formatters";

export default function AppointmentCard({ appointment, onCancel }) {
  const status = APPOINTMENT_STATUS[appointment.status];
  const isRequest = appointment.status === STATUS.REQUEST;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-bold text-gray-900">
            {appointment.doctorName ?? "سيُحدَّد الطبيب عند الجدولة"}
          </p>
          <p className="text-sm text-primary-700">
            {appointment.specialtyName}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            status?.badge ?? "bg-gray-100 text-gray-700"
          }`}
        >
          {status?.label ?? "—"}
        </span>
      </div>

      {appointment.appointmentDate ? (
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" />
            {formatDateOnly(appointment.appointmentDate)}
          </span>
          {appointment.appointmentTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {formatTime(appointment.appointmentTime)}
            </span>
          )}
        </div>
      ) : (
        isRequest && (
          <p className="mt-3 text-sm text-gray-500">
            طلبك قيد المعالجة، وستُحدَّد الجدولة تلقائياً حسب أولوية حالتك.
          </p>
        )
      )}

      {appointment.complaint && (
        <p className="mt-3 line-clamp-2 text-sm text-gray-500">
          {appointment.complaint}
        </p>
      )}

      {canPatientCancel(appointment.status) && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => onCancel(appointment)}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
          >
            {isRequest ? "إلغاء الطلب" : "إلغاء الموعد"}
          </button>
        </div>
      )}
    </div>
  );
}
