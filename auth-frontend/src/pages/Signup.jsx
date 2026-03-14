import { useState } from "react";
import { signupUser } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { siginSchema } from "../validation/authSchema";

export default function Signup() {

    const [form, setform] = useState({
        name: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setform({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(siginSchema)
    });

    const handleSubmitForm = async () => {

        try {

            console.log("form", form);

            const res = await signupUser(form);

            alert(res.data.message);   // success message from backend

            navigate("/dashboard");

        } catch (err) {

            console.log("error", err);

            if (err.response) {
                alert(err.response.data.message || "Signup failed");
            } else {
                alert("Server not responding");
            }

        }
    };

    return (

        <div className="flex items-center justify-center min-h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit(handleSubmitForm)}
                className="bg-white p-8 rounded-xl shadow-lg w-96"
            >

                <h2 className="text-2xl font-bold text-center mb-6">
                    Create Account
                </h2>

                {/* Name */}

                <div className="mb-4">
                    <input
                        name="name"
                        placeholder="Name"
                        {...register("name")}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>

                {/* Email */}

                <div className="mb-4">
                    <input
                        name="email"
                        placeholder="Email"
                        {...register("email")}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>

                {/* Password */}

                <div className="mb-6">
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        {...register("password")}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                    Sign Up
                </button>

                {/* Login link */}

                <p className="text-center text-sm mt-4">
                    Already have an account?
                    <Link
                        to="/"
                        className="text-blue-600 font-medium ml-1 hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </form>

        </div>
    );
}