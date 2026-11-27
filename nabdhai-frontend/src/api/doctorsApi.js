import axiosInstance from "./axiosInstance";

export const doctorsApi = {
  getAll: async () => (await axiosInstance.get("/Doctors")).data,
  getById: async (id) => (await axiosInstance.get(`/Doctors/${id}`)).data,
  getSchedules: async (doctorId) =>
    (await axiosInstance.get(`/Doctors/${doctorId}/schedules`)).data,
  createSchedule: async (doctorId, data) =>
    (await axiosInstance.post(`/Doctors/${doctorId}/schedules`, data)).data,
};
