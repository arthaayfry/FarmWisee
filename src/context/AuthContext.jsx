import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);



    useEffect(() => {

        const stored = localStorage.getItem('farmwise_user');

        if (stored) {
            setUser(JSON.parse(stored));
        }

        setLoading(false);

    }, []);



    /* LOGIN */
    const login = async (phone, code) => {

        try {

            const res = await api.post("/login", {
                phone,
                code
            });

            const userData = res.data.user;

            localStorage.setItem(
                "farmwise_user",
                JSON.stringify(userData)
            );

            setUser(userData);

            return { success: true };


        } catch (err) {

            return {
                success: false,
                message: err.response?.data?.message || "Login failed"
            };

        }
    };



    /* SIGNUP */
    const signup = async (name, phone, code) => {

        try {

            await api.post("/register", {
                name,
                phone,
                code
            });

            return { success: true };


        } catch (err) {

            return {
                success: false,
                message: err.response?.data?.message || "Signup failed"
            };

        }
    };



    /* LOGOUT */
    const logout = () => {

        localStorage.removeItem("farmwise_user");
        setUser(null);

    };



    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                signup,
                logout,
                loading
            }}
        >

            {children}

        </AuthContext.Provider>

    );
};



export const useAuth = () => useContext(AuthContext);
