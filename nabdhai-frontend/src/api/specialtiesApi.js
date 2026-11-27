import axiosInstance from "./axiosInstance";

export const specialtiesApi = {
  getAll: async () => (await axiosInstance.get("/Specialties")).data,
};
