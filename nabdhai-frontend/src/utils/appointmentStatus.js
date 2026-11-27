export const STATUS = {
  REQUEST: 1,
  SCHEDULED: 2,
  CANCELLED: 3,
  COMPLETED: 4,
  IN_PROGRESS: 5,
};

export const APPOINTMENT_STATUS = {
  1: { label: "بانتظار الجدولة", badge: "bg-amber-100 text-amber-800" },
  2: { label: "تمت الجدولة", badge: "bg-sky-100 text-sky-800" },
  3: { label: "ملغي", badge: "bg-gray-200 text-gray-600" },
  4: { label: "مكتمل", badge: "bg-gray-100 text-gray-700" },
  5: { label: "جارٍ الكشف", badge: "bg-violet-100 text-violet-800" },
};

export const canPatientCancel = (status) =>
  status === STATUS.REQUEST || status === STATUS.SCHEDULED;

export const canReschedule = (status) => status === STATUS.SCHEDULED;
