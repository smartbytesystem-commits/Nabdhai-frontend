import { LAST_TRIAGE_KEY } from "./constants";

export function saveLastTriage(data) {
  try {
    sessionStorage.setItem(LAST_TRIAGE_KEY, JSON.stringify(data));
  } catch {
    // التخزين غير متاح: نتجاهل، والمستخدم سيعيد الفحص
  }
}

export function readLastTriage() {
  try {
    const raw = sessionStorage.getItem(LAST_TRIAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearLastTriage() {
  try {
    sessionStorage.removeItem(LAST_TRIAGE_KEY);
  } catch {
    // لا شيء
  }
}
