import axios, { AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { logout } from "../utils/logout";

// Retrieve token from Cookies
export function getToken() {
  if (typeof window !== "undefined") {
    return Cookies.get("token");
  }
  return null;
}

// Remove token from Cookies (for logout)
export function removeToken() {
  if (typeof window !== "undefined") {
    Cookies.remove("token");
    Cookies.remove("role");
  }
}

// Create the Axios instance without Authorization header
const instance = axios.create({
  baseURL: "https://api.yatriurban.yatrimotorcycle.com/",
});

// Add request interceptor to set the Authorization header dynamically
instance.interceptors.request.use(
  (config: any) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add response interceptor to handle 401 error (Unauthorized)
instance.interceptors.response.use(
  (response: any) => response, // Return the response if successful
  (error: any) => {
    if (error.response && error.response.status === 401) {
      // If 401 Unauthorized, log the user out
      // removeToken();
      logout();
      if (window.location.pathname !== "/login") {
        window.location.href = "/login"; // Redirect to login page
      } // Redirect to login page
    }

    return Promise.reject(error); // Return the error for further handling
  },
);

// GET request
export function get(url: string, params = {}): Promise<AxiosResponse> {
  return instance.get(url, {
    params,
  });
}

// POST request
export function post(url: string, body: object): Promise<AxiosResponse> {
  return instance.post(url, body);
}

// PATCH request
export function patch(url: string, body?: any): Promise<AxiosResponse> {
  return instance.patch(url, body);
}

// PUT request
export function put(url: string, body: any): Promise<AxiosResponse> {
  return instance.put(url, body);
}

// DELETE request
export function remove(url: string): Promise<AxiosResponse> {
  return instance.delete(url);
}

const apiClient = { get, post, patch, put, remove };

export default apiClient;
