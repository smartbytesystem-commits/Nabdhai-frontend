import { useState } from "react";
import { Loader2 } from "lucide-react";
import { appointmentsApi } from "../../api/appointmentsApi";
import { doctorsApi } from "../../api/doctorsApi";
import { useFetch } from "../../hooks/useFetch";
import { extractApiError } from "../../utils/extractApiError";
import { todayString } from "../../utils/formatters";
import { clearLastTriage } from "../../utils/triageStorage";
import Button from "../common/Button";
import ErrorMessage from "../common/ErrorMessage";
import Input from "../common/Input";
import BookingSuccess from "./BookingSuccess";
import DoctorPicker from "./DoctorPicker";
import PeriodPicker from "./PeriodPicker";

export default function BookingForm({ triage }) {
  const {
    data,
    loading,
    error: loadError,
    reload,
  } = useFetch(doctorsApi.getAll);
  const [doctorId, setDoctorId] = useState(null);
  const [date, setDate] = useState("");
  const [period, setPeriod] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(null);

  const doctors = (data ?? []).filter(
    (d) => d.specialtyId === triage.specialtyId,
  );
  const canSubmit = Boolean(doctorId && date && period);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    setError("");
    setSubmitting(true);
    try {
      const appointment = await appointmentsApi.create({
        specialtyId: triage.specialtyId,
        analysisId: triage.analysisId,
        doctorId,
        appointmentDate: date,
        period,
      });
      clearLastTriage();
      setBooked(appointment);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (booked) return <BookingSuccess appointment={booked} />;

  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-2 py-10 text-gray-500"
      >
        <Loader2 className="size-5 animate-spin" />
        جاري تحميل الأطباء...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="space-y-3">
        <ErrorMessage>{loadError}</ErrorMessage>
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

  if (doctors.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
        لا يوجد أطباء متاحون في تخصص «{triage.specialtyName}» حالياً.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-gray-900">
          1. اختر الطبيب
          <span className="ms-2 text-sm font-normal text-gray-500">
            التخصص: {triage.specialtyName}
          </span>
        </h2>
        <DoctorPicker
          doctors={doctors}
          selectedId={doctorId}
          onSelect={setDoctorId}
        />
      </section>

      <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">2. اختر الموعد</h2>
        <Input
          id="appointment-date"
          label="التاريخ"
          type="date"
          required
          min={todayString()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <PeriodPicker value={period} onChange={setPeriod} />
      </section>

      <ErrorMessage>{error}</ErrorMessage>

      <Button type="submit" loading={submitting} disabled={!canSubmit}>
        تأكيد الحجز
      </Button>
    </form>
  );
}
