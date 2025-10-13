import axios, {
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { AUTH } from "./auth";
import { API_ROUTES } from "@/lib/constants/api-routes";

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  public?: boolean;
  no_toast_no_refresh?: boolean;
}

interface InterceptorConfig extends InternalAxiosRequestConfig {
  public?: boolean;
  no_toast_no_refresh?: boolean;
}

const makeRequestWith = () => {
  const axiosInstance = axios.create({
    timeout: 30000,
  });

  // Request interceptor to add auth token
  axiosInstance.interceptors.request.use((config: InterceptorConfig) => {
    if (config && config.headers) {
      // Add authorization header if not public and token exists
      if (!config.headers.Authorization && !config.public) {
        const token = AUTH.getAccessToken();
        if (token) {
          config.headers["Authorization"] = `Bearer ${token}`;
        }
      }

      // Set content type
      if (!config.headers["Content-Type"]) {
        config.headers["Content-Type"] = "application/json";
      }

      // Add required headers for 10MS API
      config.headers["X-TENMS-SOURCE-PLATFORM"] = "web";
      config.headers["X-TENMS-SOURCE-LANG"] = "en";
    }

    return config;
  });

  // Response interceptor for token refresh
  axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error) => {
      const originalRequest = error.config;

      if (
        error.response?.status === 401 &&
        !originalRequest._retry &&
        !originalRequest.url?.includes("/refresh") &&
        !originalRequest.url?.includes("/logout")
      ) {
        originalRequest._retry = true;

        try {
          const refreshToken = AUTH.getRefreshToken();
          if (refreshToken) {
            const response = await axios.post(API_ROUTES.AUTH.refresh, {
              refresh_token: refreshToken,
            });

            const { access_token, refresh_token, expires_at } =
              response.data.data;

            AUTH.setAccessToken(access_token);
            AUTH.setRefreshToken(refresh_token);
            AUTH.setExpiresAt(expires_at);

            originalRequest.headers.Authorization = `Bearer ${access_token}`;
            return axiosInstance(originalRequest);
          }
        } catch (refreshError) {
          AUTH.logout();
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return async (config: CustomAxiosRequestConfig) => {
    return await axiosInstance(config);
  };
};

const makeRequestClient = makeRequestWith();

export { makeRequestClient };
