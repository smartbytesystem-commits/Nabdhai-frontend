import { ChevronDown } from "lucide-react";
import { severityConfig } from "../../utils/severity";
import { formatDate } from "../../utils/formatters";

export default function AnalysisCard({ analysis }) {
  const severity = severityConfig[analysis.severityLevel];

  return (
    <details className="group rounded-xl border border-gray-200 bg-white shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <p className="font-bold text-gray-900">{analysis.specialtyName}</p>
          <p className="mt-0.5 text-sm text-gray-500">
            {formatDate(analysis.createdAt)}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {severity && (
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${severity.badge}`}
            >
              {severity.shortLabel}
            </span>
          )}
          <ChevronDown className="size-5 text-gray-400 transition-transform group-open:rotate-180" />
        </div>
      </summary>

      <div className="space-y-3 border-t border-gray-100 p-4 text-sm">
        <div>
          <p className="mb-1 font-semibold text-gray-700">الشكوى</p>
          <p className="whitespace-pre-line text-gray-600">
            {analysis.complaintText}
          </p>
        </div>
        <div>
          <p className="mb-1 font-semibold text-gray-700">التحليل</p>
          <p className="whitespace-pre-line leading-loose text-gray-600">
            {analysis.aiSummary}
          </p>
        </div>
      </div>
    </details>
  );
}
