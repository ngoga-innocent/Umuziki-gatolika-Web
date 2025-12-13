// src/hooks/useAuth.js
import { useSelector } from "react-redux";
import type { RootState } from "../store";
export default function useAuth() {
    const { token, user } = useSelector((state: RootState) => state.auth)

    return {
        isAuthenticated: !!token,
        user,
        isAdmin: user?.is_staff === true
    };
}
