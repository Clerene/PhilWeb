import { useState, useEffect } from "react";
import { FaHeart, FaTimes } from "react-icons/fa";
import axios from "axios";

export default function Looking() {
    const [users, setUsers] = useState<any[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState<"left" | "right" | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [profile, setProfile] = useState<any>(null);
const hasImage =
    profile?.image !== null &&
    profile?.image !== "";

const showCompleteProfileModal =
    profile &&
    (
        !hasImage ||
        !profile.bio ||
        !profile.interests?.length
    );
    const fetchUsersData = async () => {
        try {
            const res = await axios.get("/get-users", { withCredentials: true });
            setUsers(res.data.users || []);
            setCurrentIndex(0);
        } catch (err) {
            console.error(err);
            setUsers([]);
        }
    };

    useEffect(() => {
        fetchUsersData();
    }, []);

   useEffect(() => {
    axios.get("/auth-user", { withCredentials: true })
        .then(res => {
            setProfile(res.data.user);
        })
        .catch(err => {
            console.error(err);
        });
}, []);

    const user = users[currentIndex];

    const handleSwipe = async (dir: "left" | "right") => {
        if (!user || isAnimating) return;

        setDirection(dir);
        setIsAnimating(true);

        try {
            await axios.post(
                dir === "right" ? "/swipe-right" : "/swipe-left",
                { userId: user.id },
                { withCredentials: true }
            );
        } catch (err) {
            console.error(err);
        }

        setTimeout(() => {
            setCurrentIndex((prev) => {
                const next = prev + 1;
                if (next >= users.length) {
                    fetchUsersData();
                    return prev;
                }
                return next;
            });

            setDirection(null);
            setIsAnimating(false);
        }, 300);
    };

    if (!user) {
        return (
            <div className="h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-blue-50">
                <div className="text-center text-gray-500 text-lg">
                    💔 No more users to show
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 p-4">

            <div className="flex flex-col md:flex-row gap-6 items-center">

                {/* CARD */}
                <div
                    className={`relative w-[92vw] max-w-[380px] md:w-[380px] h-[480px] rounded-[30px] overflow-hidden shadow-2xl border border-white/40 backdrop-blur-xl bg-white/30 transition-all duration-300
                    ${direction === "right"
                            ? "translate-x-[420px] rotate-[18deg] opacity-0"
                            : direction === "left"
                                ? "-translate-x-[420px] -rotate-[18deg] opacity-0"
                                : "translate-x-0 rotate-0 opacity-100"
                        }`}
                >

                    {/* IMAGE */}
                    <img
                        src={`/images/pictures/${user.image}`}
                        className="w-full h-full object-cover"
                    />

                    {/* GRADIENT OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* NAME */}
                    <div className="absolute bottom-4 left-4 text-white">
                        <h1 className="text-3xl font-bold drop-shadow-lg">
                            {user.username}
                        </h1>
                        <p className="text-xs text-white/80">
                            Tap buttons to swipe
                        </p>
                    </div>

                </div>

                {/* INFO PANEL */}
                <div className="w-full md:w-[320px] max-h-[420px] overflow-y-auto bg-white/60 backdrop-blur-xl border border-white/40 rounded-2xl shadow-xl p-4">

                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        About
                    </h2>

                    <p className="bg-blue-500 text-white px-3 py-2 rounded-xl text-sm shadow">
                        {user.bio?.bio || "No bio available"}
                    </p>

                    <h3 className="mt-4 text-lg font-semibold text-gray-700">
                        Interests
                    </h3>

                    <div className="flex flex-wrap gap-2 mt-2">
                        {user.interests?.length ? (
                            user.interests.map((i: any, idx: number) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 text-xs rounded-full bg-purple-500 text-white shadow"
                                >
                                    {i.interest}
                                </span>
                            ))
                        ) : (
                            <span className="px-3 py-1 text-xs rounded-full bg-gray-400 text-white">
                                N/A
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* BUTTONS */}
            <div className="fixed bottom-6 flex gap-12 items-center">

                <button
                    onClick={() => handleSwipe("left")}
                    disabled={isAnimating}
                    className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center border justify-center text-black hover:scale-110 transition active:scale-95"
                >
                    <FaTimes size={28} />
                </button>

                <button
                    onClick={() => handleSwipe("right")}
                    disabled={isAnimating}
                    className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-red-500 shadow-lg flex items-center justify-center text-white hover:scale-110 transition active:scale-95"
                >
                    <FaHeart size={28} />
                </button>

            </div>

   {showCompleteProfileModal && (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
        <div className="bg-white w-[90%] max-w-md p-6 rounded-2xl shadow-xl text-center">

            {/* Warning Icon */}
            <div className="flex justify-center mb-3">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-100">
                    <span className="text-red-500 text-2xl font-bold">!</span>
                </div>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-2">
                Complete Your Profile
            </h2>

            <p className="text-gray-600 text-sm mb-4">
                You have to complete your profile before you can continue.
            </p>

            <button
                onClick={() => window.location.href = "/app/profile"}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition"
            >
                Go to Profile
            </button>

        </div>
    </div>
)}

        </div>
    );
}