import { useState } from "react";
import { useNavigate, NavLink } from "react-router";
import axios from "axios";
import Logo from "../../resources/images/1.png";


export default function Example() {
  const [errorMessage, setErrorMessage] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    setErrorMessage('');
    e.preventDefault();

    try {
      const response = await axios.post("/login-user", {
        email: form.email,
        password: form.password,
      }, { withCredentials: true });

      if (response.status === 200) {
        const redirect = response.data.redirect;
        navigate(redirect);
      }
    } catch (err: any) {
      if (err.response?.status === 429) {
        setErrorMessage("Too many requests. Please try again later.");
      } else if (err.response && err.response.status === 401) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">

          {/* Logo */}
          <div className="text-center">
            <img
              src={Logo}
              alt="Logo"
              className="mx-auto h-34 w-34 rounded-full border-blue-800 object-cover shadow-sm border"
            />

            <h1 className="mt-6 text-2xl font-bold text-gray-900">
              Welcome Back
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Sign in to your account
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded text-center">
              {errorMessage}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-5 rounded-lg bg-red-50 border border-red-200 p-3">
              <p className="text-sm text-red-600 text-center">
                {error}
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>

                <NavLink to="/forgot-password" className="text-sm text-indigo-500 hover:text-indigo-600">
                  Forgot?
                </NavLink>
              </div>

              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 pr-10 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    /* Eye OFF (better version) */
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C7 20 2.73 16.11 1 12c.69-1.64 1.79-3.12 3.14-4.32" />
                      <path d="M10.58 10.58A3 3 0 0 0 13.42 13.42" />
                      <path d="M9.88 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.89 11 8-1 2.38-2.88 4.47-5.34 5.93" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    /* Eye ON */
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 py-2.5 text-white font-medium hover:bg-indigo-500 transition"
            >
              Sign in
            </button>
          </form>

          {/* Register */}
          <p className="mt-6 text-center text-sm text-gray-500">
            No account?{" "}
            <NavLink
              to="/register"
              className="text-indigo-600 font-medium hover:underline"
            >
              Create one
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  )
}
