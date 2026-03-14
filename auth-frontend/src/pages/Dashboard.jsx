import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    }

    return(

        <div className="min-h-screen bg-gray-100 flex items-center justify-center">

            <div className="bg-white shadow-lg rounded-xl p-8 w-96 text-center">

                <h1 className="text-2xl font-bold mb-4">
                    Dashboard
                </h1>

                <p className="text-gray-600 mb-6">
                    Welcome,
                    <span className="font-semibold ml-1">
                        {user?.name || "User"}
                    </span>
                </p>

                <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                >
                    Logout
                </button>

            </div>

        </div>
    );
}