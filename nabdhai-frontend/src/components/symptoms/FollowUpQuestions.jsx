import Button from "../common/Button";
import Textarea from "../common/Textarea";
import VoiceInputButton from "./VoiceInputButton";

export default function FollowUpQuestions({
  complaint,
  questions,
  answer,
  onAnswerChange,
  onSubmit,
  onEdit,
}) {
  const canSubmit = answer.trim().length > 0;
  const appendText = (text) =>
    onAnswerChange(answer.trim() ? `${answer.trim()} ${text}` : text);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (canSubmit) onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="whitespace-pre-line rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
        <span className="font-semibold text-gray-700">شكواك: </span>
        {complaint}
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900">نحتاج بعض التفاصيل</h2>
        <p className="mt-1 text-sm text-gray-500">
          أجب عن الأسئلة التالية في مربع واحد.
        </p>
        <ol className="mt-3 list-decimal space-y-2 ps-5 text-gray-800">
          {questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </div>

      <Textarea
        id="answer"
        label="إجابتك"
        rows={5}
        value={answer}
        onChange={(e) => onAnswerChange(e.target.value)}
      />
      <VoiceInputButton onText={appendText} />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={!canSubmit}>
          إرسال الإجابة
        </Button>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
        >
          تعديل الشكوى
        </button>
      </div>
    </form>
  );
}
