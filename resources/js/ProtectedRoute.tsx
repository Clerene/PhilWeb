import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default function ProtectedRoute({ children }: any) {
    const [loading, setLoading] = useState(true);
    const [auth, setAuth] = useState(false);

    useEffect(() => {
        axios.get("/auth-user")
            .then(() => setAuth(true))
            .catch(() => setAuth(false))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading...</div>;

    if (!auth) {
        return <Navigate to="/login" replace />;
    }

    return children;
}