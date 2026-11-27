import { triageApi } from "../api/triageApi";
import { readLastTriage, saveLastTriage } from "./triageStorage";

export async function attachGuestTriage() {
  const saved = readLastTriage();
  const result = saved?.result;

  const alreadyHandled =
    !result ||
    result.needsMoreInfo ||
    result.analysisId ||
    !result.isSpecialtyAvailableInHospital ||
    !result.specialtyId ||
    !result.severityLevel ||
    !result.aiSummary;

  if (alreadyHandled) return saved;

  const complaintText = saved.additionalDetails
    ? `${saved.complaint} (${saved.additionalDetails})`
    : saved.complaint;

  const stored = await triageApi.saveGuestAnalysis({
    complaintText,
    detectedSpecialtyId: result.specialtyId,
    severityLevel: result.severityLevel,
    aiSummary: result.aiSummary,
  });

  const updated = {
    ...saved,
    result: { ...result, analysisId: stored.analysisId },
  };
  saveLastTriage(updated);
  return updated;
}
