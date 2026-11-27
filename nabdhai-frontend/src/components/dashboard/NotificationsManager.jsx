import { useEffect, useState } from "react";
import { notificationsApi } from "../../api/notificationsApi";
import {
  notificationStatusLabels,
  notificationStatusStyles,
} from "../../utils/constants";
import { formatDate } from "../../utils/formatters";
import getErrorMessage from "../../utils/getErrorMessage";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";

const noticeStyles = {
  success: "bg-green-50 text-green-800",
  warning: "bg-amber-50 text-amber-800",
};

export default function NotificationsManager() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [busy, setBusy] = useState(null); // "send" | "resend" | null
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null); // { type, text }

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    notificationsApi
      .getPending()
      .then((data) => {
        if (!cancelled) setNotifications(data);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const handleSend = async () => {
    const total = notifications.length;
    const confirmed = window.confirm(
      `سيتم إرسال ${total} إشعار بالبريد الإلكتروني للمرضى. هل تريد المتابعة؟`,
    );
    if (!confirmed) return;

    setError("");
    setNotice(null);
    setBusy("send");

    try {
      const { sentCount } = await notificationsApi.sendPending();

      if (sentCount < total) {
        setNotice({
          type: "warning",
          text: `تم إرسال ${sentCount} من ${total}. فشل إرسال ${
            total - sentCount
          }، استخدم "إعادة إرسال الفاشلة" لإعادة المحاولة.`,
        });
      } else {
        setNotice({
          type: "success",
          text: `تم إرسال ${sentCount} إشعار بنجاح.`,
        });
      }
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const handleResend = async () => {
    setError("");
    setNotice(null);
    setBusy("resend");

    try {
      const { sentCount } = await notificationsApi.resendFailed();

      setNotice(
        sentCount > 0
          ? { type: "success", text: `تمت إعادة إرسال ${sentCount} إشعار.` }
          : {
              type: "warning",
              text: "لا توجد إشعارات فاشلة، أو لم ينجح إرسال أي منها.",
            },
      );
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setReloadKey((k) => k + 1)}
          disabled={busy !== null}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-60"
        >
          تحديث
        </button>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleResend}
            disabled={busy !== null}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy === "resend" ? "جارٍ الإرسال..." : "إعادة إرسال الفاشلة"}
          </button>

          <Button
            type="button"
            onClick={handleSend}
            loading={busy === "send"}
            disabled={busy !== null || notifications.length === 0}
          >
            إرسال الإشعارات المعلّقة ({notifications.length})
          </Button>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className={`rounded-lg p-3 text-sm ${noticeStyles[notice.type]}`}
        >
          {notice.text}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-start font-semibold">المريض</th>
              <th className="px-4 py-3 text-start font-semibold">الرسالة</th>
              <th className="px-4 py-3 text-start font-semibold">التاريخ</th>
              <th className="px-4 py-3 text-start font-semibold">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                  جارٍ التحميل...
                </td>
              </tr>
            )}

            {!loading && notifications.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                  لا توجد إشعارات معلّقة.
                </td>
              </tr>
            )}

            {!loading &&
              notifications.map((n) => (
                <tr key={n.notificationId}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-gray-900">{n.fullName}</p>
                    <p className="text-xs text-gray-500" dir="ltr">
                      {n.email}
                    </p>
                  </td>
                  <td className="max-w-xs px-4 py-3 text-gray-700">
                    {n.message}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {formatDate(n.createdAt?.split("T")[0])}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      label={notificationStatusLabels[n.status]}
                      className={notificationStatusStyles[n.status]}
                    />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
