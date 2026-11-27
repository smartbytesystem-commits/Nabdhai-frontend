import { Send } from "lucide-react";
import Button from "../common/Button";
import Textarea from "../common/Textarea";
import VoiceInputButton from "./VoiceInputButton";

export default function ComplaintForm({ value, onChange, onSubmit }) {
  const canSubmit = value.trim().length >= 3;
  const appendText = (text) =>
    onChange(value.trim() ? `${value.trim()} ${text}` : text);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (canSubmit) onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">ما الذي تشعر به؟</h2>
        <p className="mt-1 text-sm text-gray-500">
          اكتب بكلماتك: أين العرض، ومنذ متى بدأ، وهل يصاحبه أعراض أخرى.
        </p>
      </div>

      <Textarea
        id="complaint"
        label="وصف الأعراض"
        rows={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="مثال: عندي ألم في الركبتين منذ سنتين، يزداد في الصباح ويصعّب عليّ المشي"
      />
      <VoiceInputButton onText={appendText} />
      <Button type="submit" disabled={!canSubmit}>
        حلّل أعراضي
        <Send className="size-4 rtl:-scale-x-100" />
      </Button>
    </form>
  );
}
