import { useEffect, useState } from "react";
import { doctorsApi } from "../../api/doctorsApi";
import { DAYS_OF_WEEK } from "../../utils/constants";
import Button from "../common/Button";
import Input from "../common/Input";
import StatusBadge from "../common/StatusBadge";
import getErrorMessage from "../../utils/getErrorMessage";

const emptyForm = { dayOfWeek: "0", startTime: "09:00", endTime: "15:00" };

export default function DoctorSchedulesManager() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [schedules, setSchedules] = useState([]);
  const [loadingSchedules, setLoadingSchedules] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // 1) تحميل قائمة الأطباء مرة واحدة
  useEffect(() => {
    doctorsApi
      .getAll()
      .then(setDoctors)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  // 2) تحميل جدول الدكتور المختار، ويتكرر عند تغيير الدكتور أو بعد الإضافة
  useEffect(() => {
    if (!doctorId) {
      setSchedules([]);
      return;
    }

    let cancelled = false;
    setLoadingSchedules(true);

    doctorsApi
      .getSchedules(doctorId)
      .then((data) => {
        if (!cancelled) setSchedules(data);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoadingSchedules(false);
      });

    return () => {
      cancelled = true;
    };
  }, [doctorId, reloadKey]);

  const handleDoctorChange = (e) => {
    setDoctorId(e.target.value);
    setError("");
    setNotice("");
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (form.endTime <= form.startTime) {
      setError("وقت النهاية يجب أن يكون بعد وقت البداية.");
      return;
    }

    setSaving(true);
    try {
      await doctorsApi.createSchedule(doctorId, {
        dayOfWeek: Number(form.dayOfWeek),
        startTime: `${form.startTime}:00`,
        endTime: `${form.endTime}:00`,
      });
      setNotice("تمت إضافة فترة الدوام بنجاح.");
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const sorted = [...schedules].sort(
    (a, b) =>
      a.dayOfWeek - b.dayOfWeek || a.startTime.localeCompare(b.startTime),
  );

  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="doctor"
          className="mb-1 block text-sm font-semibold text-gray-700"
        >
          اختر الطبيب
        </label>
        <select
          id="doctor"
          value={doctorId}
          onChange={handleDoctorChange}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 sm:max-w-sm"
        >
          <option value="">— اختر —</option>
          {doctors.map((d) => (
            <option key={d.doctorId} value={d.doctorId}>
              {d.fullName} — {d.specialtyName}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className="rounded-lg bg-green-50 p-3 text-sm text-green-800"
        >
          {notice}
        </p>
      )}

      {doctorId && (
        <>
          <form
            onSubmit={handleSubmit}
            className="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-4 sm:items-end"
          >
            <div>
              <label
                htmlFor="dayOfWeek"
                className="mb-1 block text-sm font-semibold text-gray-700"
              >
                اليوم
              </label>
              <select
                id="dayOfWeek"
                name="dayOfWeek"
                value={form.dayOfWeek}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              >
                {DAYS_OF_WEEK.map((day, index) => (
                  <option key={day} value={index}>
                    {day}
                  </option>
                ))}
              </select>
            </div>

            <Input
              id="startTime"
              name="startTime"
              type="time"
              label="من"
              value={form.startTime}
              onChange={handleChange}
              required
            />
            <Input
              id="endTime"
              name="endTime"
              type="time"
              label="إلى"
              value={form.endTime}
              onChange={handleChange}
              required
            />

            <Button type="submit" loading={saving}>
              إضافة فترة دوام
            </Button>
          </form>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-start font-semibold">اليوم</th>
                  <th className="px-4 py-3 text-start font-semibold">من</th>
                  <th className="px-4 py-3 text-start font-semibold">إلى</th>
                  <th className="px-4 py-3 text-start font-semibold">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loadingSchedules && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-6 text-center text-gray-500"
                    >
                      جارٍ التحميل...
                    </td>
                  </tr>
                )}

                {!loadingSchedules && sorted.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-6 text-center text-gray-500"
                    >
                      لا توجد فترات دوام لهذا الطبيب بعد.
                    </td>
                  </tr>
                )}

                {!loadingSchedules &&
                  sorted.map((s) => (
                    <tr key={s.scheduleId}>
                      <td className="px-4 py-3">{DAYS_OF_WEEK[s.dayOfWeek]}</td>
                      <td className="px-4 py-3">{s.startTime.slice(0, 5)}</td>
                      <td className="px-4 py-3">{s.endTime.slice(0, 5)}</td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          label={s.isActive ? "نشط" : "غير نشط"}
                          className={
                            s.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-600"
                          }
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
