export const TOKEN_KEY = "nabdhai_token";
// export const PENDING_TRIAGE_KEY = "nabdhai_pending_triage";
export const USER_KEY = "nabdhai_user";
export const LAST_TRIAGE_KEY = "nabdhai_last_triage";
export const SPEECH_LANG = "ar-SA";

export const DASHBOARD_BY_ROLE = {
  Admin: "/admin/dashboard",
  Doctor: "/doctor/dashboard",
  Patient: "/patient/dashboard",
};

export const ROLE_LABELS = {
  Admin: "مسؤول",
  Doctor: "طبيب",
  Patient: "مريض",
};
export const PERIOD_LABELS = {
  1: "صباحاً",
  2: "مساءً",
};

// export const APPOINTMENT_STATUS_LABELS = {
//   1: "قيد الانتظار",
//   2: "جارٍ الكشف",
//   3: "مكتمل",
// };

// حالات الموعد (أرقام حسب دليل الـ API)
export const APPOINTMENT_STATUS = {
  REQUEST: 1,
  SCHEDULED: 2,
  CANCELLED: 3,
  COMPLETED: 4,
};

export const appointmentStatusLabels = {
  1: "في انتظار الجدولة",
  2: "تم تحديد الموعد",
  3: "ملغي",
  4: "مكتمل",
};

export const appointmentStatusStyles = {
  1: "bg-amber-100 text-amber-800",
  2: "bg-sky-100 text-sky-800",
  3: "bg-red-100 text-red-700",
  4: "bg-emerald-100 text-emerald-800",
};

// حالات الإشعار
export const NOTIFICATION_STATUS = {
  PENDING: 1,
  SENT: 2,
  FAILED: 3,
};

export const notificationStatusLabels = {
  1: "معلّق",
  2: "تم الإرسال",
  3: "فشل الإرسال",
};

export const notificationStatusStyles = {
  1: "bg-amber-100 text-amber-800",
  2: "bg-emerald-100 text-emerald-800",
  3: "bg-red-100 text-red-700",
};

// الفهرس = قيمة dayOfWeek (0 = الأحد)
export const DAYS_OF_WEEK = [
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];
