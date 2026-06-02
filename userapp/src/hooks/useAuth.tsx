import { useEffect, useState } from "react";

export type AuthUser = {
    id: number;
    username: string;
    email: string;
};

export function useAuth() {
    const [user, setUser] = useState<AuthUser | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem("user");
        if (stored) setUser(JSON.parse(stored));
    }, []);

    const login = (user: AuthUser) => {
        localStorage.setItem("user", JSON.stringify(user));
        setUser(user);
    };

    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    };

    const isAuthenticated = !!user;

    return { user, login, logout, isAuthenticated };
}
