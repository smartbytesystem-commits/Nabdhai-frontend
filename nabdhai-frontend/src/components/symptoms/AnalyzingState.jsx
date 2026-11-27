import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const SLOW_AFTER_SECONDS = 120;

export default function AnalyzingState({ onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const isSlow = seconds >= SLOW_AFTER_SECONDS;

  return (
    <div className="py-10 text-center">
      <div role="status">
        <Loader2 className="mx-auto size-12 animate-spin text-primary-600" />
        <p className="mt-4 text-lg font-bold text-gray-900">
          جاري تحليل أعراضك...
        </p>
        <p className="mt-1 text-sm text-gray-500">
          قد يستغرق التحليل عدة دقائق، يرجى عدم إغلاق الصفحة.
        </p>
      </div>

      <p aria-hidden="true" className="mt-3 text-sm text-gray-400">
        مرّت {seconds} ثانية
      </p>

      {isSlow && (
        <p className="mx-auto mt-4 max-w-sm rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          التحليل يستغرق أطول من المعتاد. يمكنك الاستمرار في الانتظار أو الإلغاء
          والمحاولة لاحقاً.
        </p>
      )}

      <button
        type="button"
        onClick={onCancel}
        className="mt-5 rounded-lg border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
      >
        إلغاء
      </button>
    </div>
  );
}
