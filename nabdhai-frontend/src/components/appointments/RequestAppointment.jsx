import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleCheck, Send } from "lucide-react";
import { appointmentsApi } from "../../api/appointmentsApi";
import { extractApiError } from "../../utils/extractApiError";
import { severityConfig } from "../../utils/severity";
import { clearLastTriage } from "../../utils/triageStorage";
import Button from "../common/Button";
import ErrorMessage from "../common/ErrorMessage";

export default function RequestAppointment({ triage }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const severity = severityConfig[triage.severityLevel];

  const handleSubmit = async () => {
    setError("");
    setSubmitting(true);
    try {
      await appointmentsApi.create({ analysisId: triage.analysisId });
      clearLastTriage();
      setSent(true);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
        <div className="flex items-center gap-3 text-green-900">
          <CircleCheck className="size-9 shrink-0 text-green-600" />
          <h2 className="text-xl font-bold">تم استلام طلب موعدك</h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-green-900">
          حالة طلبك الآن «بانتظار الجدولة». سيحدد النظام الطبيب والموعد
          تلقائياً، وتظهر التفاصيل في لوحتك عند الجدولة.
        </p>
        <Link
          to="/patient/dashboard"
          className="mt-5 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
        >
          الذهاب إلى لوحتي
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">التخصص المناسب لحالتك</p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <p className="text-lg font-bold text-gray-900">
            {triage.specialtyName}
          </p>
          {severity && (
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${severity.badge}`}
            >
              {severity.shortLabel}
            </span>
          )}
        </div>
      </div>

      <ol className="list-decimal space-y-2 rounded-2xl bg-sky-50 p-5 ps-9 text-sm leading-relaxed text-sky-900">
        <li>ترسل طلب موعد مبنياً على نتيجة فحصك.</li>
        <li>يحدد النظام تلقائياً الطبيب والتاريخ والوقت حسب أولوية الحالة.</li>
        <li>
          تظهر لك التفاصيل في لوحتك عند الجدولة، ويمكنك إلغاء الطلب قبل ذلك أو
          بعده.
        </li>
      </ol>

      <ErrorMessage>{error}</ErrorMessage>

      <Button type="button" loading={submitting} onClick={handleSubmit}>
        إرسال طلب الموعد
        <Send className="size-4 rtl:-scale-x-100" />
      </Button>
    </div>
  );
}
