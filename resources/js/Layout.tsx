import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
    return (
        <div className="flex flex-col md:flex-row h-screen overflow-hidden">

            {/* Sidebar */}
            <Sidebar />

            {/* Content */}
            <div className="flex-1 p-3 md:p-6 overflow-y-auto bg-gray-50">
                <Outlet />
            </div>

        </div>
    );
}