import { Link } from "react-router-dom";
import { CalendarCheck, Info, Stethoscope } from "lucide-react";

export default function SpecialtyCard({ specialtyName, isAvailable, canBook }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <Stethoscope className="size-6" />
        </div>
        <div>
          <p className="text-sm text-gray-500">التخصص المناسب لحالتك</p>
          <p className="text-lg font-bold text-gray-900">
            {specialtyName || "غير محدد"}
          </p>
        </div>
      </div>

      {isAvailable ? (
        canBook && (
          <Link
            to="/book-appointment"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
          >
            <CalendarCheck className="size-5" />
            احجز موعداً
          </Link>
        )
      ) : (
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
          <Info className="mt-0.5 size-4 shrink-0" />
          <p>
            هذا التخصص غير متوفر حالياً في عيادات مستشفانا. ننصحك بالتوجه إلى
            عيادة خارجية متخصصة.
          </p>
        </div>
      )}
    </div>
  );
}
