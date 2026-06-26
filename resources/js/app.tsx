import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactDOM from "react-dom/client";

import Layout from "./Layout";

import Looking from "./pages/Looking";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";

import Login from "./Login";
import Register from "./Register";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPasswordProcess";
import HomePage from "./HomePage";

import ProtectedRoute from "./ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Protected */}
                <Route path="/app" element={<Layout />}>

                    <Route path="looking" element={
                        <ProtectedRoute>
                            <Looking />
                        </ProtectedRoute>
                    } />

                    <Route path="messages" element={
                        <ProtectedRoute>
                            <Messages />
                        </ProtectedRoute>
                    } />

                    <Route path="profile" element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    } />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

const rootElement = document.getElementById("app");
if (rootElement) {
    ReactDOM.createRoot(rootElement).render(<App />);
}
