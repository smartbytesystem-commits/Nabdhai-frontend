import { Link } from "react-router-dom";
import { CircleCheck } from "lucide-react";
import { appointmentStatusLabels, PERIOD_LABELS } from "../../utils/constants";
import { formatDateOnly } from "../../utils/formatters";

export default function BookingSuccess({ appointment }) {
  const rows = [
    ["الطبيب", appointment.doctorName],
    ["التخصص", appointment.specialtyName],
    ["التاريخ", formatDateOnly(appointment.appointmentDate)],
    ["الفترة", PERIOD_LABELS[appointment.period]],
    ["الحالة", appointmentStatusLabels[appointment.status]],
  ];

  return (
    <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
      <div className="flex items-center gap-3 text-green-900">
        <CircleCheck className="size-9 shrink-0 text-green-600" />
        <h2 className="text-xl font-bold">تم حجز موعدك</h2>
      </div>

      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-lg bg-white p-3">
            <dt className="text-gray-500">{label}</dt>
            <dd className="mt-0.5 font-semibold text-gray-900">{value}</dd>
          </div>
        ))}
      </dl>

      <Link
        to="/patient/dashboard"
        className="mt-6 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
      >
        الذهاب إلى لوحتي
      </Link>
    </div>
  );
}
