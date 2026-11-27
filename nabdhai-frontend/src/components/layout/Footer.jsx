import { HeartPulse } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center gap-2 font-bold text-primary-700">
          <HeartPulse className="size-5" />
          نبض
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500">
          تنبيه طبي: نتائج الفحص استرشادية فقط ولا تغني عن استشارة الطبيب. في
          الحالات الطارئة تواصل مع الإسعاف فوراً.
        </p>

        <p className="mt-4 text-xs text-gray-400">
          © {new Date().getFullYear()} نبض. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
