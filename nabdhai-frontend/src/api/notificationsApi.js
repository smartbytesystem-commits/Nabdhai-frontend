import axiosInstance from "./axiosInstance";

export const notificationsApi = {
  getPending: async () =>
    (await axiosInstance.get("/Notifications/PendingAppointments")).data,

  sendPending: async () =>
    (await axiosInstance.post("/Notifications/SendPendingAppointments")).data,

  resendFailed: async () =>
    (await axiosInstance.post("/Notifications/ResendFailedAppointments")).data,
};
