import { useState } from "react";
import { Navigate } from "react-router-dom";
import { attachGuestTriage } from "../utils/guestTriage";
import { extractApiError } from "../utils/extractApiError";
import { readLastTriage } from "../utils/triageStorage";
import Button from "../components/common/Button";
import ErrorMessage from "../components/common/ErrorMessage";
import BookingForm from "../components/appointments/BookingForm";
import RequestAppointment from "../components/appointments/RequestAppointment";

export default function BookAppointment() {
  const [saved, setSaved] = useState(readLastTriage);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const result = saved?.result;

  if (!result || result.needsMoreInfo) {
    return <Navigate to="/symptom-checker" replace />;
  }

  if (!result.isSpecialtyAvailableInHospital || !result.specialtyId) {
    return <Navigate to="/triage-result" replace />;
  }

  const handleSave = async () => {
    setSaveError("");
    setSaving(true);
    try {
      setSaved(await attachGuestTriage());
    } catch (err) {
      setSaveError(extractApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">طلب موعد</h1>
      {/* {result.analysisId ? (
        <BookingForm triage={result} />
      ) : ( */}
      {result.analysisId ? (
        <RequestAppointment triage={result} />
      ) : (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <p className="font-bold">نتيجة فحصك لم تُحفظ في حسابك بعد</p>
          <p className="mt-2 text-sm leading-relaxed">
            الحجز يتطلب نتيجة فحص محفوظة. اضغط الزر لحفظ نتيجتك ومتابعة الحجز،
            دون الحاجة إلى إعادة الفحص.
          </p>
          <ErrorMessage className="mt-3">{saveError}</ErrorMessage>
          <Button
            type="button"
            loading={saving}
            onClick={handleSave}
            className="mt-4"
          >
            حفظ النتيجة ومتابعة الحجز
          </Button>
        </div>
      )}
    </div>
  );
}
