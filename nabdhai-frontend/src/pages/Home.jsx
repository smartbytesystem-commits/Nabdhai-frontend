import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarCheck,
  ClipboardList,
  Stethoscope,
  TriangleAlert,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "صف أعراضك",
    text: "اكتب ما تشعر به بكلماتك، وسنسألك أسئلة بسيطة لفهم حالتك.",
  },
  {
    icon: Stethoscope,
    title: "احصل على التصنيف",
    text: "نحدد لك مدى استعجال حالتك والتخصص الطبي الأنسب لها.",
  },
  {
    icon: CalendarCheck,
    title: "اطلب موعدك",
    text: "يحدد النظام الطبيب والموعد المناسبين تلقائياً حسب أولوية حالتك.",
  },
];

export default function Home() {
  return (
    <div>
      {/* 1) الواجهة الرئيسية */}
      <section className="py-12 text-center md:py-20">
        <h1 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
          اعرف مدى خطورة أعراضك{" "}
          <span className="text-primary-600">خلال دقيقة</span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
          صف أعراضك واحصل على تصنيف مبدئي لحالتك، ثم احجز موعداً مع الطبيب
          المناسب.
        </p>

        <Link
          to="/symptom-checker"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
        >
          ابدأ فحص الأعراض
          <ArrowLeft className="size-5" />
        </Link>

        <p className="mt-3 text-sm text-gray-500">
          بدون الحاجة إلى تسجيل الدخول
        </p>
      </section>

      {/* 2) كيف يعمل */}
      <section className="py-8">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
          كيف يعمل نبض؟
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <Icon className="size-7" />
              </div>
              <p className="mt-4 text-sm font-semibold text-primary-600">
                الخطوة {index + 1}
              </p>
              <h3 className="mt-1 text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3) تنبيه طبي */}
      <section className="py-8">
        <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <TriangleAlert className="mt-0.5 size-5 shrink-0" />
          <p className="text-sm leading-relaxed">
            نتائج نبض استرشادية فقط ولا تُغني عن استشارة الطبيب. إذا كانت حالتك
            طارئة (ألم شديد في الصدر، صعوبة في التنفس، فقدان وعي)، تواصل مع
            الإسعاف فوراً.
          </p>
        </div>
      </section>
    </div>
  );
}
