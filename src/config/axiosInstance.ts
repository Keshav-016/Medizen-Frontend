import axios, { AxiosInstance } from "axios";
import { notify } from "../utils/ToastNotify";
import { RoleEnum } from "../enum/roleEnum";

export const baseURL = import.meta.env.VITE_API_BASE_URL;

export const UserApplicationClient: AxiosInstance = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
    timeout: 8000,
  },
});

export const UserApplicationClientMedia: AxiosInstance = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "multipart/form-data",
    timeout: 8000,
  },
});

const requestInterceptor = (config: any) => {
  const token =
    sessionStorage.getItem("token") || localStorage.getItem("token");
  if (token) {
    config.headers!.Authorization = `Bearer ${token}`;
  }
  return config;
};

const responseInterceptor = async (error: any, instance: AxiosInstance) => {
  const originalRequest = error.config;
  if (error.response.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;
    const refreshToken = localStorage.getItem("refreshToken");
    try {
      const response = await axios.post(`${baseURL}user/refresh-token`, {
        refreshToken,
      });
      localStorage.setItem("token", response.data.newAccessToken);
      instance.defaults.headers.common["Authorization"] =
        `Bearer ${response.data.newAccessToken}`;
      return instance(originalRequest);
    } catch (err) {
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      sessionStorage.removeItem("token");
    }
  } else if (error.response.status === 403 && !error.response.data.success) {
    const role = error.response.data.data;
    const route =
      role === RoleEnum.ADMIN
        ? "/admin-login"
        : role === RoleEnum.PHARMACIST
          ? "/pharma-login"
          : "/customer";
    window.location.href = `${import.meta.env.VITE_APP_URL}${route}`;
  }
  notify(error.response.data.message);
  return Promise.reject(error);
};

//apply request interceptor
UserApplicationClient.interceptors.request.use(requestInterceptor);
UserApplicationClientMedia.interceptors.request.use(requestInterceptor);

//apply response interceptor
UserApplicationClient.interceptors.response.use(
  (response) => response,
  (error) => responseInterceptor(error, UserApplicationClient)
);
UserApplicationClientMedia.interceptors.response.use(
  (response) => response,
  (error) => responseInterceptor(error, UserApplicationClientMedia)
);
