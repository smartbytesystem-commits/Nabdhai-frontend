import { severityConfig } from "../../utils/severity";

export default function SeverityCard({ level }) {
  const config = severityConfig[level];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-5 ${config.box}`}
    >
      <Icon className={`size-10 shrink-0 ${config.iconColor}`} />
      <div>
        <p className="text-sm font-semibold opacity-80">درجة الخطورة</p>
        <p className="text-xl font-bold">{config.title}</p>
        {config.text && <p className="mt-0.5 text-sm">{config.text}</p>}
      </div>
    </div>
  );
}
