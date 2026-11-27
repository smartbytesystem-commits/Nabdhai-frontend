// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Loader2 } from "lucide-react";
// import { appointmentsApi } from "../../api/appointmentsApi";
// import { useFetch } from "../../hooks/useFetch";
// import { PERIOD_LABELS } from "../../utils/constants";
// import { extractApiError } from "../../utils/extractApiError";
// import { formatDateOnly } from "../../utils/formatters";
// import Button from "../common/Button";
// import ErrorMessage from "../common/ErrorMessage";
// import Modal from "../common/Modal";
// import AppointmentCard from "./AppointmentCard";

// export default function MyAppointments() {
//   const { data, setData, loading, error, reload } = useFetch(
//     appointmentsApi.getMine,
//   );
//   const [toCancel, setToCancel] = useState(null);
//   const [cancelling, setCancelling] = useState(false);
//   const [cancelError, setCancelError] = useState("");

//   const closeModal = () => {
//     setToCancel(null);
//     setCancelError("");
//   };

//   const handleConfirmCancel = async () => {
//     setCancelError("");
//     setCancelling(true);
//     try {
//       await appointmentsApi.remove(toCancel.appointmentId);
//       setData((prev) =>
//         prev.filter((a) => a.appointmentId !== toCancel.appointmentId),
//       );
//       closeModal();
//     } catch (err) {
//       setCancelError(extractApiError(err));
//     } finally {
//       setCancelling(false);
//     }
//   };

//   // النشطة أولاً بالأقرب تاريخاً، ثم المكتملة بالأحدث
//   const sorted = [...(data ?? [])].sort((a, b) => {
//     const aDone = a.status === 3;
//     const bDone = b.status === 3;
//     if (aDone !== bDone) return aDone ? 1 : -1;
//     const byDate = a.appointmentDate.localeCompare(b.appointmentDate);
//     return aDone ? -byDate : byDate;
//   });

//   if (loading) {
//     return (
//       <div
//         role="status"
//         className="flex items-center justify-center gap-2 py-10 text-gray-500"
//       >
//         <Loader2 className="size-5 animate-spin" />
//         جاري تحميل مواعيدك...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="space-y-3">
//         <ErrorMessage>{error}</ErrorMessage>
//         <button
//           type="button"
//           onClick={reload}
//           className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
//         >
//           إعادة المحاولة
//         </button>
//       </div>
//     );
//   }

//   if (sorted.length === 0) {
//     return (
//       <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
//         <p className="font-semibold text-gray-700">لا توجد مواعيد بعد</p>
//         <p className="mt-1 text-sm text-gray-500">
//           ابدأ بفحص أعراضك ليُحدَّد التخصص المناسب، ثم احجز موعدك.
//         </p>
//         <Link
//           to="/symptom-checker"
//           className="mt-4 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
//         >
//           ابدأ فحص الأعراض
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <>
//       <div className="space-y-3">
//         {sorted.map((appointment) => (
//           <AppointmentCard
//             key={appointment.appointmentId}
//             appointment={appointment}
//             onCancel={setToCancel}
//           />
//         ))}
//       </div>

//       {toCancel && (
//         <Modal title="إلغاء الموعد" onClose={closeModal}>
//           <p className="text-sm leading-relaxed text-gray-700">
//             هل تريد إلغاء موعدك مع {toCancel.doctorName} يوم{" "}
//             {formatDateOnly(toCancel.appointmentDate)} (
//             {PERIOD_LABELS[toCancel.period]})؟ لا يمكن التراجع عن هذا الإجراء.
//           </p>

//           <ErrorMessage className="mt-3">{cancelError}</ErrorMessage>

//           <div className="mt-5 flex flex-wrap gap-3">
//             <Button
//               type="button"
//               variant="danger"
//               loading={cancelling}
//               onClick={handleConfirmCancel}
//             >
//               نعم، ألغِ الموعد
//             </Button>
//             <button
//               type="button"
//               onClick={closeModal}
//               className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
//             >
//               تراجع
//             </button>
//           </div>
//         </Modal>
//       )}
//     </>
//   );
// }

import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, RefreshCw } from "lucide-react";
import { appointmentsApi } from "../../api/appointmentsApi";
import { useFetch } from "../../hooks/useFetch";
import { STATUS } from "../../utils/appointmentStatus";
import { extractApiError } from "../../utils/extractApiError";
import { formatDateOnly } from "../../utils/formatters";
import Button from "../common/Button";
import ErrorMessage from "../common/ErrorMessage";
import Modal from "../common/Modal";
import AppointmentCard from "./AppointmentCard";

const ACTIVE = [STATUS.REQUEST, STATUS.SCHEDULED, STATUS.IN_PROGRESS];

export default function MyAppointments() {
  const { data, setData, loading, error, reload } = useFetch(
    appointmentsApi.getMine,
  );
  const [toCancel, setToCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");

  const closeModal = () => {
    setToCancel(null);
    setCancelError("");
  };

  const handleConfirmCancel = async () => {
    setCancelError("");
    setCancelling(true);
    try {
      await appointmentsApi.cancel(toCancel.appointmentId);
      setData((prev) =>
        prev.map((a) =>
          a.appointmentId === toCancel.appointmentId
            ? { ...a, status: STATUS.CANCELLED }
            : a,
        ),
      );
      closeModal();
    } catch (err) {
      setCancelError(extractApiError(err));
    } finally {
      setCancelling(false);
    }
  };

  const rank = (a) => (ACTIVE.includes(a.status) ? 0 : 1);

  // النشطة أولاً بالأقرب موعداً، ثم المنتهية والملغاة بالأحدث
  const sorted = [...(data ?? [])].sort((a, b) => {
    if (rank(a) !== rank(b)) return rank(a) - rank(b);
    const byDate = (a.appointmentDate ?? "9999-12-31").localeCompare(
      b.appointmentDate ?? "9999-12-31",
    );
    return rank(a) === 0 ? byDate : -byDate;
  });

  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-2 py-10 text-gray-500"
      >
        <Loader2 className="size-5 animate-spin" />
        جاري تحميل مواعيدك...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3">
        <ErrorMessage>{error}</ErrorMessage>
        <button
          type="button"
          onClick={reload}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <p className="font-semibold text-gray-700">لا توجد مواعيد بعد</p>
        <p className="mt-1 text-sm text-gray-500">
          ابدأ بفحص أعراضك ثم اطلب موعدك، ويحدد النظام الطبيب والوقت تلقائياً.
        </p>
        <Link
          to="/symptom-checker"
          className="mt-4 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
        >
          ابدأ فحص الأعراض
        </Link>
      </div>
    );
  }

  const cancelLabel =
    toCancel?.status === STATUS.REQUEST ? "طلب الموعد" : "الموعد";

  return (
    <>
      <div className="mb-3 flex justify-end">
        <button
          type="button"
          onClick={reload}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
        >
          <RefreshCw className="size-4" />
          تحديث الحالة
        </button>
      </div>

      <div className="space-y-3">
        {sorted.map((appointment) => (
          <AppointmentCard
            key={appointment.appointmentId}
            appointment={appointment}
            onCancel={setToCancel}
          />
        ))}
      </div>

      {toCancel && (
        <Modal title="تأكيد الإلغاء" onClose={closeModal}>
          <p className="text-sm leading-relaxed text-gray-700">
            هل تريد إلغاء {cancelLabel}
            {toCancel.doctorName ? ` مع ${toCancel.doctorName}` : ""}
            {toCancel.appointmentDate
              ? ` يوم ${formatDateOnly(toCancel.appointmentDate)}`
              : ""}
            ؟ لا يمكن التراجع عن الإلغاء.
          </p>

          <ErrorMessage className="mt-3">{cancelError}</ErrorMessage>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              type="button"
              variant="danger"
              loading={cancelling}
              onClick={handleConfirmCancel}
            >
              نعم، ألغِ
            </Button>
            <button
              type="button"
              onClick={closeModal}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
            >
              تراجع
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
