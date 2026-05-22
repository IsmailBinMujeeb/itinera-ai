import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = async (data: { email: string; password: string }) => {
        const response = await api.post('/user/login', data);

        setUser(response.data.data);

        return response.data;
    };

    const register = async (data: { email: string; password: string; name: string }) => {
        const response = await api.post('/user/register', data);

        setUser(response.data.data);

        return response.data;
    };

    const logout = async () => {
        await api.post('/user/logout');

        setUser(null);
    };

    const refreshToken = async () => {
        try {
            await api.post('/user/refresh');
            const response = await api.get('/user/me');
            setUser(response.data.data);
        } catch (error) {
            console.log(error);
            setUser(null);
        }
    };

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                await refreshToken();
            } finally {
                setLoading(false);
            }
        };

        initializeAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                login,
                register,
                logout,
                loading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
