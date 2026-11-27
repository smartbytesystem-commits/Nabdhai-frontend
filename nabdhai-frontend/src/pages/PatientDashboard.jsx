import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AnalysisHistory from "../components/dashboard/AnalysisHistory";
import MyAppointments from "../components/dashboard/MyAppointments";

export default function PatientDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            مرحباً، {user.fullName}
          </h1>
          <p className="mt-1 text-sm text-gray-500">لوحة المريض</p>
        </div>

        <Link
          to="/symptom-checker"
          className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          <ClipboardList className="size-5" />
          فحص أعراض جديد
        </Link>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-bold text-gray-900">مواعيدي</h2>
        <MyAppointments />
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-gray-900">سجل فحوصاتي</h2>
        <AnalysisHistory />
      </section>

      {/* قسم "مواعيدي" يُضاف هنا عند وصول عقد المواعيد */}
    </div>
  );
}
