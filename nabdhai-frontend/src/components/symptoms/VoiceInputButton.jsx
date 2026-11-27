import { Mic, Square } from "lucide-react";
import { useSpeechRecognition } from "../../hooks/useSpeechRecognition";

export default function VoiceInputButton({ onText }) {
  const { isSupported, listening, error, start, stop } = useSpeechRecognition({
    onResult: onText,
  });

  if (!isSupported) return null;

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={listening ? stop : start}
        aria-pressed={listening}
        className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
          listening
            ? "animate-pulse border-red-300 bg-red-50 text-red-700"
            : "border-gray-300 text-gray-700 hover:bg-gray-100"
        }`}
      >
        {listening ? <Square className="size-4" /> : <Mic className="size-4" />}
        {listening ? "جاري الاستماع... اضغط للإيقاف" : "تحدّث بدل الكتابة"}
      </button>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <p className="text-xs text-gray-400">
        عند استخدام الصوت قد يرسل المتصفح التسجيل إلى خدمة التعرف على الكلام
        التابعة له.
      </p>
    </div>
  );
}
