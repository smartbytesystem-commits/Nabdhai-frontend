import axiosInstance from "./axiosInstance";

export const adminApi = {
  getUsers: async () => (await axiosInstance.get("/Admin/users")).data,

  updateUserStatus: async (userId, isActive) =>
    (await axiosInstance.patch(`/Admin/users/${userId}/status`, { isActive }))
      .data,

  createDoctor: async (payload) =>
    (await axiosInstance.post("/Admin/doctors", payload)).data,

  createAdmin: async (payload) =>
    (await axiosInstance.post("/Admin/admins", payload)).data,
};
