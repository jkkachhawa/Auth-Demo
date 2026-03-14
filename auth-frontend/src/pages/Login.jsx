import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../validation/authSchema";

export default function Login(){

    const [form, setForm] = useState({
        email: "",
        password:""
    });

    const {login} = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(loginSchema)
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name] : e.target.value
        });
    };

    const handleLogin = async (data) => {

        console.log("form", data);

        try{

            const res = await loginUser(data);

            login(res.data);

            navigate("/dashboard");

        }catch(err){

            console.log("error", err);

            alert(err.response?.data?.message || "Login failed");

        }
    };

    return(

        <div className="flex items-center justify-center min-h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit(handleLogin)}
                className="bg-white p-8 rounded-xl shadow-lg w-96"
            >

                <h2 className="text-2xl font-bold text-center mb-6">
                    Login
                </h2>

                {/* Email */}

                <div className="mb-4">

                    <input
                        name="email"
                        placeholder="Email"
                        {...register("email")}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email.message}
                        </p>
                    )}

                </div>

                {/* Password */}

                <div className="mb-4">

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        {...register("password")}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.password.message}
                        </p>
                    )}

                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Login
                </button>
                
                {/* Link */}
                <p className="text-center text-sm mt-4">
                    Don't have an account?
                    <Link
                        to="/signup"
                        className="text-blue-600 font-medium ml-1 hover:underline"
                    >
                        Sign up
                    </Link>
                </p>

            </form>

        </div>
    );
}