import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../contexts/AuthContext.jsx";

export default function RequireAuth({ children }) {
    const token = useContext(AuthContext).token;
    
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return children;
}   