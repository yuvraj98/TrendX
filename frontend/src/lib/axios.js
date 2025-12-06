import axios from 'axios';
import { useAuthStore } from '@/store/useAuthStore';

// Create Axios Instance
export const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Important for Cookies
});

// Request Interceptor
apiClient.interceptors.request.use(
    (config) => {
        // We don't need to manually attach tokens anymore as we use HttpOnly cookies
        // But we can attach other headers if needed
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor
apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Handle 401 Unauthorized (Token Expired)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            // Since we use cookies, the browser handles the refresh flow mostly, 
            // but if we were using a separate refresh token endpoint, strictly, 
            // we would call it here.
            // For now, if 401, we logout user on client side

            const { logout } = useAuthStore.getState();
            logout();
            window.location.href = '/auth/login';
            return Promise.reject(error);
        }

        return Promise.reject(error);
    }
);
