import axiosInstance from "./axiosInstance";

export const triageApi = {
  analyzeComplaint: async (complaint, additionalDetails = null, signal) =>
    (
      await axiosInstance.post(
        "/Triage/analyze",
        { complaint, additionalDetails },
        { signal },
      )
    ).data,

  saveGuestAnalysis: async (payload) =>
    (await axiosInstance.post("/TriageAnalyses/save", payload)).data,

  getMyAnalyses: async () => (await axiosInstance.get("/TriageAnalyses")).data,

  getAnalysisById: async (id) =>
    (await axiosInstance.get(`/TriageAnalyses/${id}`)).data,
};
