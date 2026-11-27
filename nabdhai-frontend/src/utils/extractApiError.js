const knownMessages = {
  "Doctor is not available.":
    "الطبيب غير متاح في هذا التاريخ والفترة، اختر موعداً آخر.",
  "This analysis is already linked to an appointment.":
    "هذا التحليل مرتبط بموعد سابق.",
  "Appointment date cannot be in the past.": "لا يمكن اختيار تاريخ في الماضي.",
  "Patient does not exist.": "لم يتم العثور على حساب المريض.",
  "An unexpected error occurred.": "حدث خطأ غير متوقع في الخادم.",
  "Appointment status has changed. Please refresh and try again.":
    "تغيّرت حالة الموعد، تم تحديث القائمة.",
};

const translate = (text) => {
  if (knownMessages[text]) return knownMessages[text];
  if (text.startsWith("Cannot change appointment status")) {
    return "لا يمكن تغيير حالة الموعد بهذا الانتقال.";
  }
  return text;
};

export function extractApiError(error) {
  if (!error.response) {
    return "تعذر الاتصال بالخادم، تأكد من تشغيل الـ Backend.";
  }

  const { status, data } = error.response;

  if (status === 403) return "ليس لديك صلاحية للوصول إلى هذا الإجراء.";
  if (typeof data === "string" && data) return translate(data);
  if (data?.message) return translate(data.message);
  if (data?.errors) return Object.values(data.errors).flat().join(" - ");
  if (data?.detail) return translate(data.detail);

  return "حدث خطأ غير متوقع.";
}

export function isRequestCanceled(error) {
  return error?.code === "ERR_CANCELED";
}
