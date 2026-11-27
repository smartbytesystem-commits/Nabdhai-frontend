import { useAuth } from "../context/AuthContext";
import DoctorAppointments from "../components/dashboard/DoctorAppointments";

export default function DoctorDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">لوحة الطبيب</h1>
        <p className="mt-1 text-sm text-gray-500">مرحباً، {user.fullName}</p>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-bold text-gray-900">مواعيدي</h2>
        <DoctorAppointments />
      </section>
    </div>
  );
}
