import { Stethoscope } from "lucide-react";

export default function DoctorCard({ doctor, selected = false, children }) {
  return (
    <div
      className={`flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition-colors ${
        selected
          ? "border-primary-500 ring-2 ring-primary-100"
          : "border-gray-200"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <Stethoscope className="size-6" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-bold text-gray-900">{doctor.fullName}</p>
          <p className="text-sm text-primary-700">{doctor.specialtyName}</p>
        </div>
      </div>

      {doctor.bio && (
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          {doctor.bio}
        </p>
      )}

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
