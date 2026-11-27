import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { triageApi } from "../../api/triageApi";
import { extractApiError } from "../../utils/extractApiError";
import ErrorMessage from "../common/ErrorMessage";
import AnalysisCard from "./AnalysisCard";

export default function AnalysisHistory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    triageApi
      .getMyAnalyses()
      .then((data) => {
        if (!ignore) setItems(data);
      })
      .catch((err) => {
        if (!ignore) setError(extractApiError(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const handleRetry = () => {
    setError("");
    setLoading(true);
    setAttempt((a) => a + 1);
  };

  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-2 py-10 text-gray-500"
      >
        <Loader2 className="size-5 animate-spin" />
        جاري تحميل سجلك...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3">
        <ErrorMessage>{error}</ErrorMessage>
        <button
          type="button"
          onClick={handleRetry}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <p className="font-semibold text-gray-700">لا توجد فحوصات محفوظة بعد</p>
        <p className="mt-1 text-sm text-gray-500">
          ستظهر هنا نتائج فحوصاتك المحفوظة.
        </p>
        <Link
          to="/symptom-checker"
          className="mt-4 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
        >
          ابدأ فحص الأعراض
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((analysis) => (
        <AnalysisCard key={analysis.analysisId} analysis={analysis} />
      ))}
    </div>
  );
}
