import axiosInstance from "./axiosInstance";

export const authApi = {
  registerPatient: async (payload) =>
    (await axiosInstance.post("/Auth/register", payload)).data,

  login: async (payload) =>
    (await axiosInstance.post("/Auth/login", payload)).data,
};
