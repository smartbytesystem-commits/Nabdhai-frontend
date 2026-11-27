const tones = {
  neutral: {
    box: "border-gray-200 bg-white",
    title: "text-gray-900",
    icon: "text-primary-600",
  },
  danger: {
    box: "border-red-200 bg-red-50",
    title: "text-red-800",
    icon: "text-red-600",
  },
  info: {
    box: "border-sky-200 bg-sky-50",
    title: "text-sky-900",
    icon: "text-sky-600",
  },
};

export default function ReportSection({
  icon: Icon,
  title,
  tone = "neutral",
  children,
}) {
  const t = tones[tone];

  return (
    <section className={`rounded-2xl border p-5 shadow-sm ${t.box}`}>
      <h2
        className={`mb-3 flex items-center gap-2 text-lg font-bold ${t.title}`}
      >
        <Icon className={`size-5 shrink-0 ${t.icon}`} />
        {title}
      </h2>
      {children}
    </section>
  );
}
