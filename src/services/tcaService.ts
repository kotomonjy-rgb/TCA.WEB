
import axios from "axios";

const API_URL = "https://localhost/Tca-Api";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

// Intercepteur : ajouter automatiquement le JWT
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

export const BadgeListPrint = async (
    codeOrganisme: string,
    etatStart: number,
    etatEnd: number,
    provisoire: number
) => {
    const response = await api.get(
        "/Badge/BadgeListPrint",
        {
            params: {
                codeOrganisme,
                etatStart,
                etatEnd,
                provisoire
            },
            responseType: "blob"
        }
    );

    return response.data;
};
