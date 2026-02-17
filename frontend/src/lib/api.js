export const API_URL = "http://localhost:5000/api";

const getHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};

export const api = {
    get: async (endpoint) => {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "GET",
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error(await response.text());
        return response.json();
    },
    post: async (endpoint, data) => {
        // Mock Auth
        if (endpoint === '/auth/login' || endpoint === '/auth/register') {
            console.log("Mocking auth for:", endpoint, data);
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        token: "mock-jwt-token-12345",
                        user: {
                            id: "1",
                            email: data.email,
                            role: data.role || "user",
                            name: "Mock User"
                        }
                    });
                }, 800);
            });
        }

        // Mock Notifications
        if (endpoint === '/notifications/send') {
            console.log("Mocking notification for:", data);
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({ success: true });
                }, 800);
            });
        }

        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error(await response.text());
        return response.json();
    },
    put: async (endpoint, data) => {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "PUT",
            headers: getHeaders(),
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error(await response.text());
        return response.json();
    },
    delete: async (endpoint) => {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "DELETE",
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error(await response.text());
        return response.json();
    },
};
