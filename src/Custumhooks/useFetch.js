import { useState } from "react";
import AxiosInstance from "../API/AxiosInstance";

function useFetch() {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Login API
    const login = async (loginData) => {
        try {
            setError(null);
            setLoading(true);

            const response = await AxiosInstance.post(
                '/api/auth/login',
                loginData
            );

            return response.data;

        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
            throw err;

        } finally {
            setLoading(false);
        }
    }

     const register = async (loginData) => {
        try {
            setError(null);
            setLoading(true);

            const response = await AxiosInstance.post(
                '/api/auth/register',
                loginData
            );

            return response.data;

        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
            throw err;

        } finally {
            setLoading(false);
        }
    }

    return {
        login,
        register, 
        loading,
        error
    }
}

export default useFetch;
