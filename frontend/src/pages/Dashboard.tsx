import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import api from "../api/axios";

export function Dashboard() {
    const [user, setUser] = useState<null | { firstName: string; lastName: string; email: string }>(null);
    const navigate = useNavigate();

    useEffect(() => {
        api.get("/user/get").then(res => setUser(res.data.user));
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
    };

    if (!user) {
        return <Navigate to="/signin" replace />;
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h2 className="text-xl font-bold mb-2">
                    {user.firstName} {user.lastName}
                </h2>
                <p className="text-gray-600 mb-6">{user.email}</p>

                <button
                    onClick={logout}
                    className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
