import { CircleCheck, Siren, TriangleAlert } from "lucide-react";

export const severityConfig = {
  1: {
    icon: CircleCheck,
    title: "حالة عادية ومستقرة",
    shortLabel: "عادية",
    text: "",
    box: "border-green-200 bg-green-50 text-green-900",
    iconColor: "text-green-600",
    badge: "bg-green-100 text-green-800",
  },
  2: {
    icon: TriangleAlert,
    title: "حالة متوسطة",
    shortLabel: "متوسطة",
    text: "تستدعي مراجعة الطبيب قريباً.",
    box: "border-orange-200 bg-orange-50 text-orange-900",
    iconColor: "text-orange-600",
    badge: "bg-orange-100 text-orange-800",
  },
  3: {
    icon: Siren,
    title: "حالة خطيرة أو طارئة",
    shortLabel: "خطيرة",
    text: "توجّه إلى الطبيب أو الطوارئ بأسرع وقت.",
    box: "border-red-300 bg-red-50 text-red-900",
    iconColor: "text-red-600",
    badge: "bg-red-100 text-red-800",
  },
};
