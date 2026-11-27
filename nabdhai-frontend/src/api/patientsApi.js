import axiosInstance from "./axiosInstance";

export const patientsApi = {
  getById: async (id) => (await axiosInstance.get(`/Patients/${id}`)).data,

  update: async (id, payload) =>
    (await axiosInstance.put(`/Patients/${id}`, payload)).data,
};
