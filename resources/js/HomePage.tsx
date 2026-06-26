import { Link } from "react-router-dom";
import Logo from "../../resources/images/1.png";

export default function HomePage() {
    return (
        <div className="min-h-screen relative flex flex-col overflow-hidden">

            <div className="absolute inset-0 flex items-center justify-center">
                <img
                    src={Logo}
                    alt="bg-logo"
                    className="w-[120%] max-w-none"
                />
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-pink-600/80 via-red-500/70 to-yellow-400/60"></div>

            <div className="absolute inset-0 bg-black/20"></div>

            <div className="relative z-10 flex flex-col flex-1">

                <main className="flex-1 flex flex-col md:flex-row items-center justify-center px-6 md:px-20 gap-10">

                    <div className="text-center md:text-left max-w-xl">

                        <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                            Find Your{" "}
                            <span className="text-yellow-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                                Perfect Match
                            </span>{" "}
                            ❤️
                        </h2>

                        <p className="mt-4 text-white text-lg font-medium drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                            Connect with people who share your interests, vibe, and lifestyle.
                            Start meaningful relationships today.
                        </p>

                        <div className="mt-6 flex gap-4 justify-center md:justify-start">
                            <Link
                                to="/login"
                                className="bg-white text-pink-600 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-pink-100 transition"
                            >
                                Sign In
                            </Link>
                        </div>

                    </div>
                </main>

                <footer className="text-center text-white/80 py-4 text-sm drop-shadow-md">
                    © 2026 PhilWeb. All rights reserved.
                </footer>

            </div>
        </div>
    );
}