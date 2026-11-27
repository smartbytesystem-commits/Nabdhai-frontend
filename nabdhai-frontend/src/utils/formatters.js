// export function formatDate(iso) {
//   const date = new Date(iso);
//   if (Number.isNaN(date.getTime())) return "";

//   return date.toLocaleDateString("ar-EG", {
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//   });
// }

// "2026-11-25" -> "25 نوفمبر 2026"
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(
    "ar-EG-u-nu-latn",
    { year: "numeric", month: "long", day: "numeric" },
  );
};

// "11:00:00" -> "11:00"
export const formatTime = (timeString) =>
  timeString ? timeString.slice(0, 5) : "—";

export function todayString() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function formatDateOnly(value) {
  return formatDate(`${value}T00:00:00`);
}
