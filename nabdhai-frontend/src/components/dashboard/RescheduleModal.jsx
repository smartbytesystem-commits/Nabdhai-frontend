import { useState } from "react";
import { appointmentsApi } from "../../api/appointmentsApi";
import { doctorsApi } from "../../api/doctorsApi";
import { useFetch } from "../../hooks/useFetch";
import { extractApiError } from "../../utils/extractApiError";
import { todayString } from "../../utils/formatters";
import Button from "../common/Button";
import ErrorMessage from "../common/ErrorMessage";
import Input from "../common/Input";
import Modal from "../common/Modal";
import Select from "../common/Select";

export default function RescheduleModal({ appointment, onClose, onSaved }) {
  const { data, loading, error: loadError } = useFetch(doctorsApi.getAll);
  const [doctorId, setDoctorId] = useState(String(appointment.doctorId ?? ""));
  const [date, setDate] = useState(appointment.appointmentDate ?? "");
  const [time, setTime] = useState(
    appointment.appointmentTime?.slice(0, 5) ?? "",
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const doctors = (data ?? []).filter(
    (d) => d.specialtyId === appointment.specialtyId,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await appointmentsApi.reschedule(appointment.appointmentId, {
        doctorId: Number(doctorId),
        appointmentDate: date,
        appointmentTime: `${time}:00`,
      });
      onSaved();
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal title="إعادة جدولة الموعد" onClose={onClose}>
      <p className="mb-4 text-sm text-gray-600">
        المريض:{" "}
        <span className="font-semibold text-gray-900">
          {appointment.patientName}
        </span>
        {" · "}
        {appointment.specialtyName?.trim()}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          id="resched-doctor"
          label="الطبيب"
          required
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          disabled={loading}
        >
          <option value="">
            {loading ? "جاري التحميل..." : "اختر الطبيب"}
          </option>
          {doctors.map((d) => (
            <option key={d.doctorId} value={d.doctorId}>
              {d.fullName}
            </option>
          ))}
        </Select>

        <Input
          id="resched-date"
          label="التاريخ"
          type="date"
          required
          min={todayString()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <Input
          id="resched-time"
          label="الوقت"
          type="time"
          required
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <ErrorMessage>{loadError || error}</ErrorMessage>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" loading={saving}>
            حفظ التعديل
          </Button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
          >
            إلغاء
          </button>
        </div>
      </form>
    </Modal>
  );
}
