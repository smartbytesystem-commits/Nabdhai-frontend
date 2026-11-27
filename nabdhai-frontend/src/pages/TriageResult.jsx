import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  Activity,
  ClipboardList,
  RotateCcw,
  Search,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { readLastTriage } from "../utils/triageStorage";
import SeverityCard from "../components/triage/SeverityCard";
import SpecialtyCard from "../components/triage/SpecialtyCard";
import ReportSection from "../components/triage/ReportSection";
import TitledItems from "../components/triage/TitledItems";
import BulletList from "../components/triage/BulletList";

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

  const hasCauses = result.possibleCauses?.length > 0;
  const hasRedFlags = result.redFlags?.length > 0;
  const hasGuidance = result.temporaryGuidance?.length > 0;
  const hasPrep = result.optionalClarifyingQuestions?.length > 0;
  const hasReport =
    result.urgencyAssessment ||
    hasCauses ||
    hasRedFlags ||
    hasGuidance ||
    hasPrep;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">نتيجة التصنيف</h1>

      <SeverityCard level={result.severityLevel} />

      {result.urgencyAssessment && (
        <ReportSection icon={Activity} title="التقييم العام">
          <p className="whitespace-pre-line leading-loose text-gray-700">
            {result.urgencyAssessment}
          </p>
        </ReportSection>
      )}

      {hasRedFlags && (
        <ReportSection
          icon={TriangleAlert}
          tone="danger"
          title="علامات خطر تستدعي التوجه للطوارئ فوراً"
        >
          <BulletList items={result.redFlags} className="text-red-900" />
        </ReportSection>
      )}

      <SpecialtyCard
        specialtyName={result.specialtyName}
        isAvailable={isAvailable}
        canBook={canBook}
      />

      {hasCauses && (
        <ReportSection icon={Search} title="أسباب تستوجب الفحص الطبي">
          <TitledItems items={result.possibleCauses} />
        </ReportSection>
      )}

      {hasGuidance && (
        <ReportSection
          icon={ShieldCheck}
          title="إرشادات مؤقتة لحين الوصول للطبيب"
        >
          <TitledItems items={result.temporaryGuidance} />
        </ReportSection>
      )}

      {hasPrep && (
        <ReportSection
          icon={ClipboardList}
          tone="info"
          title="تفاصيل يُفضّل تحضيرها للطبيب"
        >
          <BulletList
            items={result.optionalClarifyingQuestions}
            className="text-sky-900"
          />
        </ReportSection>
      )}

      {!hasReport && result.aiSummary && (
        <ReportSection icon={Activity} title="تحليل حالتك">
          <p className="whitespace-pre-line leading-loose text-gray-700">
            {result.aiSummary}
          </p>
        </ReportSection>
      )}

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
