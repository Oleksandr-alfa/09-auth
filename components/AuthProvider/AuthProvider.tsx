"use client";

import { getMe } from "@/lib/api/clientApi";
import { checkSession} from "@/lib/api/clientApi";
import { useEffect } from "react";
import { useAuthStore } from "@/lib/store/authStore";
type Props = {
    children: React.ReactNode;
};
const AuthProvider = ({ children }: Props) => {
    const setUser = useAuthStore((state) => state.setUser);
    const clearIsAuthenticated = useAuthStore((state)=>state.clearIsAuthenticated);
    useEffect(() => {
        const checkUserSession = async () => {  
            const isAuthenticated = await checkSession();
            if (isAuthenticated) {
                const user = await getMe();
                if(user) setUser(user);
            } else {    
                clearIsAuthenticated();
            }
        };
        checkUserSession();
    }, [setUser, clearIsAuthenticated]);
    return children
};
    
export default AuthProvider;