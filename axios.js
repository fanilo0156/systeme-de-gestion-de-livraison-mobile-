import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/**
 * Intercepteur request:
 * Ampidirina automatique ny token rehefa efa connecté ilay utilisateur.
 */
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    } catch (error) {
      console.log("TOKEN REQUEST ERROR:", error);
      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Intercepteur response:
 * Mitantana erreur API amin’ny toerana iray.
 */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Erreur inconnue";

    console.log("API ERROR:", {
      baseURL: error.config?.baseURL,
      url: error.config?.url,
      method: error.config?.method,
      status,
      message,
      data: error.response?.data,
    });
    console.log("API_URL MOBILE:", API_URL);

    /**
     * Raha token expiré na tsy valid dia esorina amin'ny stockage.
     * Ny redirection login dia hotantanan'ny AuthContext / navigation any aoriana.
     */
    if (status === 401) {
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("user");
    }

    return Promise.reject(error);
  }
);

export default api;