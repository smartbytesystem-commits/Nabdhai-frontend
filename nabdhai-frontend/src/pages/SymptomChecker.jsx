import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { triageApi } from "../api/triageApi";
import { extractApiError, isRequestCanceled } from "../utils/extractApiError";
import { saveLastTriage } from "../utils/triageStorage";
import ErrorMessage from "../components/common/ErrorMessage";
import ComplaintForm from "../components/symptoms/ComplaintForm";
import FollowUpQuestions from "../components/symptoms/FollowUpQuestions";
import AnalyzingState from "../components/symptoms/AnalyzingState";

export default function SymptomChecker() {
  const navigate = useNavigate();
  const abortRef = useRef(null);
  const [complaint, setComplaint] = useState("");
  const [answer, setAnswer] = useState("");
  const [details, setDetails] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // عند مغادرة الصفحة نلغي أي طلب ما زال معلقاً
  useEffect(() => () => abortRef.current?.abort(), []);

  const runAnalysis = async (additionalDetails) => {
    const controller = new AbortController();
    abortRef.current = controller;

    setError("");
    setLoading(true);
    try {
      const data = await triageApi.analyzeComplaint(
        complaint.trim(),
        additionalDetails,
        controller.signal,
      );

      if (data.needsMoreInfo) {
        setDetails(additionalDetails ?? "");
        setQuestions(data.followUpQuestions);
        setAnswer("");
      } else {
        saveLastTriage({
          complaint: complaint.trim(),
          additionalDetails,
          result: data,
        });
        navigate("/triage-result");
      }
    } catch (err) {
      if (!isRequestCanceled(err)) setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComplaint = () => runAnalysis(null);

  const handleSubmitAnswer = () =>
    runAnalysis([details, answer.trim()].filter(Boolean).join("\n"));

  const handleCancel = () => abortRef.current?.abort();

  const handleEditComplaint = () => {
    setQuestions([]);
    setDetails("");
    setAnswer("");
    setError("");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">فحص الأعراض</h1>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        {loading ? (
          <AnalyzingState onCancel={handleCancel} />
        ) : (
          <>
            <ErrorMessage className="mb-4">{error}</ErrorMessage>

            {questions.length > 0 ? (
              <FollowUpQuestions
                complaint={complaint}
                questions={questions}
                answer={answer}
                onAnswerChange={setAnswer}
                onSubmit={handleSubmitAnswer}
                onEdit={handleEditComplaint}
              />
            ) : (
              <ComplaintForm
                value={complaint}
                onChange={setComplaint}
                onSubmit={handleSubmitComplaint}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
