import { useEffect, useRef, useState } from "react";
import { SPEECH_LANG } from "../utils/constants";

const SpeechRecognition =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : undefined;

const errorMessages = {
  "not-allowed":
    "تم رفض إذن الميكروفون. فعّله من إعدادات المتصفح ثم حاول مجدداً.",
  "service-not-allowed":
    "تم رفض إذن الميكروفون. فعّله من إعدادات المتصفح ثم حاول مجدداً.",
  "no-speech": "لم نسمع شيئاً، حاول مرة أخرى.",
  "audio-capture": "لم يتم العثور على ميكروفون.",
  network: "تعذر الاتصال بخدمة التعرف على الصوت.",
};

export function useSpeechRecognition({ onResult }) {
  const recognitionRef = useRef(null);
  const onResultRef = useRef(onResult);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");

  // نحتفظ بأحدث نسخة من الدالة حتى لا نستخدم نصاً قديماً
  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  // عند اختفاء المكوّن نوقف الميكروفون
  useEffect(() => () => recognitionRef.current?.abort(), []);

  const start = () => {
    if (!SpeechRecognition) return;
    setError("");

    const recognition = new SpeechRecognition();
    recognition.lang = SPEECH_LANG;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let text = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) text += event.results[i][0].transcript;
      }
      if (text.trim()) onResultRef.current(text.trim());
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      setError(errorMessages[event.error] ?? "تعذر التعرف على الصوت.");
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const stop = () => recognitionRef.current?.stop();

  return {
    isSupported: Boolean(SpeechRecognition),
    listening,
    error,
    start,
    stop,
  };
}
