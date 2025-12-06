import { apiClient } from '../../lib/axios';

// --- Auth API ---
export const authApi = {
    login: async (credentials) => {
        const { data } = await apiClient.post('/auth/login', credentials);
        return {
            token: "cookie-based", // Token is handled via HTTP-only cookie now
            user: data
        };
    },

    register: async (userData) => {
        const { data } = await apiClient.post('/auth/register', userData);
        return {
            token: "cookie-based",
            user: data
        };
    },

    logout: async () => {
        const { data } = await apiClient.post('/auth/logout');
        return data;
    }
};

// --- Dashboard API ---
export const dashboardApi = {
    getStats: async () => {
        const { data } = await apiClient.get('/insights/stats');
        return data;
    }
};

// --- User API ---
export const userApi = {
    getAll: async () => {
        const { data } = await apiClient.get('/users');
        return data;
    }
};

// --- Trends API ---
export const trendsApi = {
    getAll: async () => {
        const { data } = await apiClient.get('/trends');
        return data;
    }
};
