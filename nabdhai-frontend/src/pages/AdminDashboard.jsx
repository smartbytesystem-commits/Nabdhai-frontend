import { useState } from "react";
import { Stethoscope, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/common/Modal";
import Tabs from "../components/common/Tabs";
import CreateAccountForm from "../components/dashboard/CreateAccountForm";
import UsersManager from "../components/dashboard/UsersManager";
import DoctorSchedulesManager from "../components/dashboard/DoctorSchedulesManager";
import AppointmentsManager from "../components/dashboard/AppointmentsManager";
import NotificationsManager from "../components/dashboard/NotificationsManager";

const tabs = [
  { id: "schedules", label: "جداول الأطباء" },
  { id: "appointments", label: "المواعيد" },
  { id: "notifications", label: "الإشعارات" },
  { id: "users", label: "المستخدمون" },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("schedules");
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const openModal = (kind) => {
    setNotice("");
    setModal(kind);
  };

  const handleCreated = (result) => {
    setModal(null);
    setNotice(result.message);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">لوحة الأدمن</h1>
        <p className="mt-1 text-sm text-gray-500">مرحباً، {user.fullName}</p>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === "schedules" && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">
            جداول دوام الأطباء
          </h2>
          <DoctorSchedulesManager />
        </section>
      )}

      {activeTab === "appointments" && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">إدارة المواعيد</h2>
          <AppointmentsManager />
        </section>
      )}
      {activeTab === "notifications" && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">إشعارات المواعيد</h2>
          <NotificationsManager />
        </section>
      )}
      {activeTab === "users" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-gray-900">
              إدارة المستخدمين
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openModal("doctor")}
                className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
              >
                <Stethoscope className="size-4" />
                إضافة طبيب
              </button>
              <button
                type="button"
                onClick={() => openModal("admin")}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              >
                <UserPlus className="size-4" />
                إضافة مسؤول
              </button>
            </div>
          </div>

          {notice && (
            <p
              role="status"
              className="rounded-lg bg-green-50 p-3 text-sm text-green-800"
            >
              {notice}
            </p>
          )}

          <UsersManager reloadKey={reloadKey} />
        </section>
      )}

      {modal && (
        <Modal
          title={modal === "doctor" ? "إضافة طبيب" : "إضافة مسؤول"}
          onClose={() => setModal(null)}
        >
          <CreateAccountForm
            kind={modal}
            onSuccess={handleCreated}
            onCancel={() => setModal(null)}
          />
        </Modal>
      )}
    </div>
  );
}
