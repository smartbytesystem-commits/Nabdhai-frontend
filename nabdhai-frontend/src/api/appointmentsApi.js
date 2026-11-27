import axiosInstance from "./axiosInstance";

export const appointmentsApi = {
  create: async (payload) =>
    (await axiosInstance.post("/Appointments", payload)).data,

  // للمريض: مواعيده فقط
  getMine: async () =>
    (await axiosInstance.get("/Appointments/MyAppointments")).data,

  // للأدمن: كل المواعيد
  getAll: async () => (await axiosInstance.get("/Appointments")).data,

  // إلغاء المريض لموعده
  cancel: async (id) =>
    (await axiosInstance.patch(`/Appointments/${id}/Cancel`)).data,

  // إلغاء الأدمن لأي موعد
  adminCancel: async (id) =>
    (await axiosInstance.patch(`/Appointments/${id}/AdminCancel`)).data,

  getDoctorAppointments: async () =>
    (await axiosInstance.get("/Appointments/DoctorAppointments")).data,

  updateStatus: async (id, status) =>
    (await axiosInstance.put(`/Appointments/${id}/Status`, { status })).data,

  reschedule: async (id, payload) =>
    (await axiosInstance.put(`/Appointments/${id}/Reschedule`, payload)).data,
};
