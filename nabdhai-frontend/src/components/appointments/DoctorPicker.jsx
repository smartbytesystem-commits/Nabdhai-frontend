import { Check } from "lucide-react";
import DoctorCard from "../doctors/DoctorCard";

export default function DoctorPicker({ doctors, selectedId, onSelect }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {doctors.map((doctor) => {
        const selected = doctor.doctorId === selectedId;

        return (
          <DoctorCard key={doctor.doctorId} doctor={doctor} selected={selected}>
            <button
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(doctor.doctorId)}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                selected
                  ? "bg-primary-600 text-white"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {selected ? (
                <>
                  <Check className="size-4" />
                  تم الاختيار
                </>
              ) : (
                "اختيار هذا الطبيب"
              )}
            </button>
          </DoctorCard>
        );
      })}
    </div>
  );
}
