import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { readLastTriage } from "../utils/triageStorage";
import SeverityCard from "../components/triage/SeverityCard";
import SpecialtyCard from "../components/triage/SpecialtyCard";

export default function TriageResult() {
  const { isAuthenticated, user } = useAuth();
  const [saved] = useState(readLastTriage);

  if (!saved?.result || saved.result.needsMoreInfo) {
    return <Navigate to="/symptom-checker" replace />;
  }

  const { complaint, additionalDetails, result } = saved;
  const isAvailable = Boolean(
    result.isSpecialtyAvailableInHospital && result.specialtyId,
  );
  const canBook = !isAuthenticated || user.role === "Patient";

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">نتيجة التصنيف</h1>

      <SeverityCard level={result.severityLevel} />

      {result.aiSummary && (
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-900">تحليل حالتك</h2>
          <p className="whitespace-pre-line leading-loose text-gray-700">
            {result.aiSummary}
          </p>
        </section>
      )}

      <SpecialtyCard
        specialtyName={result.specialtyName}
        isAvailable={isAvailable}
        canBook={canBook}
      />

      <details className="rounded-xl border border-gray-200 bg-white p-4 text-sm">
        <summary className="cursor-pointer font-semibold text-gray-700">
          ما أدخلته في الفحص
        </summary>
        <div className="mt-3 space-y-2 whitespace-pre-line text-gray-600">
          <p>{complaint}</p>
          {additionalDetails && <p>{additionalDetails}</p>}
        </div>
      </details>

      <Link
        to="/symptom-checker"
        className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
      >
        <RotateCcw className="size-4" />
        فحص جديد
      </Link>
    </div>
  );
}
