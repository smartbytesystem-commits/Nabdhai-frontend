import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { doctorsApi } from "../api/doctorsApi";
import { useFetch } from "../hooks/useFetch";
import ErrorMessage from "../components/common/ErrorMessage";
import DoctorCard from "../components/doctors/DoctorCard";

export default function Doctors() {
  const { data, loading, error, reload } = useFetch(doctorsApi.getAll);
  const [specialtyId, setSpecialtyId] = useState("all");

  const doctors = data ?? [];

  // لا يوجد endpoint للتخصصات، فنستخرجها من الأطباء أنفسهم
  const specialties = [
    ...new Map(doctors.map((d) => [d.specialtyId, d.specialtyName])),
  ].map(([id, name]) => ({ id, name }));

  const visible =
    specialtyId === "all"
      ? doctors
      : doctors.filter((d) => d.specialtyId === specialtyId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">الأطباء</h1>
        <p className="mt-1 text-sm text-gray-500">
          لطلب موعد{" "}
          <Link
            to="/symptom-checker"
            className="font-semibold text-primary-700 underline"
          >
            فحص الأعراض
          </Link>{" "}
          ليُحدَّد التخصص المناسب لحالتك.
        </p>
      </div>

      {loading ? (
        <div
          role="status"
          className="flex items-center justify-center gap-2 py-10 text-gray-500"
        >
          <Loader2 className="size-5 animate-spin" />
          جاري تحميل الأطباء...
        </div>
      ) : error ? (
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
      ) : doctors.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
          لا يوجد أطباء مسجلون بعد.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={specialtyId === "all"}
              onClick={() => setSpecialtyId("all")}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                specialtyId === "all"
                  ? "bg-primary-600 text-white"
                  : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100"
              }`}
            >
              الكل ({doctors.length})
            </button>
            {specialties.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={specialtyId === id}
                onClick={() => setSpecialtyId(id)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  specialtyId === id
                    ? "bg-primary-600 text-white"
                    : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-100"
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((doctor) => (
              <DoctorCard key={doctor.doctorId} doctor={doctor} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
