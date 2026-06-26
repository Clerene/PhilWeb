import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { Menu, Users, MessageCircle, User, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Sidebar() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "auto";
    }, [open]);

    const handleLogout = async () => {
        try {
            await axios.post("/logout-user", {}, { withCredentials: true });
            navigate("/");
        } catch (err) {
            console.error(err);
            navigate("/");
        }
    };

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `
        relative flex items-center gap-3 px-4 py-3 rounded-xl
        transition-all duration-200 group
        ${isActive
            ? "bg-gradient-to-r from-blue-600/20 to-indigo-600/10 text-black shadow-md"
            : "text-gray-300 hover:bg-white/5 hover:text-black hover:translate-x-1"
        }
    `;

    return (
        <>
            {/* MOBILE TOP BAR */}
            <div className="md:hidden flex items-center justify-between bg-gray-950 text-black px-4 py-3 border-b border-gray-300">
                <button
                    onClick={() => setOpen(!open)}
                    className="p-2 rounded-lg hover:bg-black/10 transition"
                >
                    <Menu />
                </button>

                <h1 className="font-semibold tracking-wide text-black">
                    PhilWeb
                </h1>
            </div>

            {/* SIDEBAR */}
            <div
                className={`
                    fixed md:relative z-50 h-full w-270px
                    bg-white-950 text-black
                    border-r border-gray-300
                    shadow-2xl
                    transition-transform duration-300 ease-in-out
                    ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
                `}
            >
                {/* HEADER */}
                <div className="px-5 py-6 border-b border-gray-300">
                    <h2 className="text-xl font-bold tracking-wide text-center">
                        PhilWeb
                    </h2>
                </div>

                {/* NAV */}
                <div className="flex flex-col gap-2 px-3 py-4">

                    <NavLink to="/app/looking" className={linkClass}>
                        <span className="p-2 rounded-lg bg-black/5 text-black group-hover:bg-black/10">
                            <Users size={18} />
                        </span>
                        <span className="font-medium text-black">Looking</span>
                    </NavLink>

                    <NavLink to="/app/messages" className={linkClass}>
                        <span className="p-2 rounded-lg bg-black/5 text-black group-hover:bg-black/10">
                            <MessageCircle size={18} />
                        </span>
                        <span className="font-medium text-black">Messages</span>
                    </NavLink>

                    <NavLink to="/app/profile" className={linkClass}>
                        <span className="p-2 rounded-lg bg-black/5 text-black group-hover:bg-black/10">
                            <User size={18} />
                        </span>
                        <span className="font-medium text-black">Profile</span>
                    </NavLink>

                    {/* DIVIDER */}
                    <div className="my-4 border-t border-gray-300" />

                    {/* LOGOUT */}
                    <button
                        onClick={handleLogout}
                        className="
                            flex items-center gap-3 px-4 py-3 rounded-xl
                            text-black-400 hover:bg-red-400
                            transition-all duration-200
                        "
                    >
                        <span className="p-2 rounded-lg bg-red-100 text-red-600">
                            <LogOut size={18} />
                        </span>
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </div>

            {/* BACKDROP */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/60 md:hidden backdrop-blur-sm"
                    onClick={() => setOpen(false)}
                />
            )}
        </>
    );
}