import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
        gender: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        setErrorMessage('');
        setSuccessMessage('');
        e.preventDefault();

        try {
            const response = await axios.post("/register-user", formData);

            console.log(response.data);

            setSuccessMessage("Successfully registered! Redirecting to login...");

            // wait 2 seconds then redirect
            setTimeout(() => {
                navigate("/");
            }, 2000);

        } catch (err) {
            console.error(err.response?.data);

            if (err.response?.status === 429) {
                setErrorMessage("Too many requests. Please try again later.");
            } else if (err.response?.status === 400) {
                setErrorMessage(err.response.data.message || "Invalid input.");
            } else {
                setErrorMessage("Registration failed. Please try again.");
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            {errorMessage && (
                <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded">
                    {errorMessage}
                </div>
            )}
            {successMessage && (
                <div className="p-3 mb-4 text-sm text-green-700 bg-green-100 rounded">
                    {successMessage}
                </div>
            )}
            <div className="w-[400px] border border-gray-300 rounded-md p-6">


                <form onSubmit={handleRegister} className="flex flex-col items-center">

                    <label className="text-2xl mb-5 text-gray-800">
                        Register
                    </label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Input your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-2 mb-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
                    />

                    <input
                        type="text"
                        name="username"
                        placeholder="Input your username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full p-2 mb-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
                    />

                    <div className="relative w-full mb-2">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Input your password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full p-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? (
                                /* Eye Off */
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C7 20 2.73 16.11 1 12c.69-1.64 1.79-3.12 3.14-4.32" />
                                    <path d="M10.58 10.58A3 3 0 0 0 13.42 13.42" />
                                    <path d="M9.88 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.89 11 8-1 2.38-2.88 4.47-5.34 5.93" />
                                    <line x1="1" y1="1" x2="23" y2="23" />
                                </svg>
                            ) : (
                                /* Eye On */
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            )}
                        </button>
                    </div>

                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                        className="w-full p-2 mb-3 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
                    >
                        <option value="" disabled>Select your gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>

                    <button
                        type="submit"
                        className="w-full p-2 bg-blue-500 text-white rounded-md hover:bg-blue-700 transition"
                    >
                        Register
                    </button>

                </form>

                <div className="flex flex-col items-center mt-4">
                    <Link to="/" className="text-black hover:text-blue-500 hover:underline">
                        Login
                    </Link>
                    <Link to="/forgot-password" className="text-black hover:text-blue-500 hover:underline mt-1">
                        Forgot Password
                    </Link>
                </div>

            </div>
        </div>
    );
}