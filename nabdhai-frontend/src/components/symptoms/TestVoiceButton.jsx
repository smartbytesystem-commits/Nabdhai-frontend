import { useState } from "react";
import { Mic, Square } from "lucide-react";
import { useAudioRecorder } from "../../hooks/useAudioRecorder";
import { speechApi } from "../../api/speechApi";

export default function TestVoiceButton() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAudio = async (blob) => {
    console.log("Audio size:", blob.size);
    console.log("Audio type:", blob.type);

    setLoading(true);

    try {
      const response = await speechApi.transcribe(blob, "ar");
      console.log("Backend response:", response);

      setResult(
        response.text || response.transcript || JSON.stringify(response),
      );
    } catch (error) {
      console.error("Transcription error:", error);
      setResult("فشل تحويل الصوت. راجعي Console.");
    } finally {
      setLoading(false);
    }
  };

  const { recording, error, start, stop } = useAudioRecorder({
    onAudio: handleAudio,
  });

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={recording ? stop : start}
        disabled={loading}
      >
        {recording ? <Square /> : <Mic />}
        {recording ? "إيقاف التسجيل" : "ابدئي التسجيل"}
      </button>

      {loading && <p>جارٍ تحويل الصوت...</p>}
      {error && <p>{error}</p>}
      {result && <p>{result}</p>}
    </div>
  );
}
