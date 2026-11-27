// import axios from "axios";
// import { TOKEN_KEY } from "../utils/constants";
// import { LAST_TRIAGE_KEY, USER_KEY } from "../utils/constants";

// const axiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL,
//   timeout: 0, // بدون حد زمني: تحليل الذكاء الاصطناعي قد يأخذ حتى 180 ثانية
//   headers: { "Content-Type": "application/json" },
// });

// // axiosInstance.interceptors.request.use((config) => {
// //   const token = localStorage.getItem(TOKEN_KEY);
// //   if (token) {
// //     config.headers.Authorization = `Bearer ${token}`;
// //   }
// //   return config;
// // });

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const status = error.response?.status;
//     const isAuthCall = error.config?.url?.includes("/Auth/");
//     const hadSession = Boolean(localStorage.getItem(TOKEN_KEY));

//     if (status === 401 && hadSession && !isAuthCall) {
//       localStorage.removeItem(TOKEN_KEY);
//       localStorage.removeItem(USER_KEY);
//       sessionStorage.removeItem(LAST_TRIAGE_KEY);
//       window.location.assign("/auth?expired=1");
//     }

//     return Promise.reject(error);
//   },
// );
// export default axiosInstance;

import axios from "axios";
import { TOKEN_KEY, USER_KEY, LAST_TRIAGE_KEY } from "../utils/constants";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 0,
  headers: { "Content-Type": "application/json" },
});

// إرسال JWT مع كل طلب يحتاج مصادقة
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    const isAuthCall = url.includes("/Auth/");
    const hadSession = Boolean(localStorage.getItem(TOKEN_KEY));

    if (status === 401 && hadSession && !isAuthCall) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(LAST_TRIAGE_KEY);

      window.location.assign("/auth?expired=1");
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
