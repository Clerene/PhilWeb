import { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function Profile() {
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [error, setError] = useState("");
    const [showInterestModal, setShowInterestModal] = useState(false);
    const [showArtistModal, setShowArtistModal] = useState(false);

    const [interest, setInterest] = useState<any[]>([]);
    const [bio, setBio] = useState<any[]>([]);
    const [profile, setProfile] = useState<any | null>(null);

    const [newInterest, setNewInterest] = useState("");
    const [newBio, setNewBio] = useState("");

    const isEditingBio = bio.length > 0;

    const handlePhotoClick = () => {
        fileInputRef.current?.click();
    };

    const fetchInterestData = async () => {
        try {
            const res = await axios.get("/interest", { withCredentials: true });
            const data = res.data.interest;
            setInterest(Array.isArray(data) ? data : data ? [data] : []);
        } catch (err) {
            console.error(err);
            setInterest([]);
        }
    };

    const fetchBioData = async () => {
        try {
            const res = await axios.get("/bio", { withCredentials: true });
            const data = res.data.bio;
            setBio(Array.isArray(data) ? data : data ? [data] : []);
        } catch (err) {
            console.error(err);
            setBio([]);
        }
    };

    const fetchProfileData = async () => {
        try {
            const res = await axios.get("/profileData", { withCredentials: true });
            setProfile(res.data.profile || null);
        } catch (err) {
            console.error(err);
            setProfile(null);
        }
    };

    useEffect(() => {
        fetchBioData();
        fetchInterestData();
        fetchProfileData();
    }, []);

    const addInterest = async () => {
        if (!newInterest.trim()) return;

        try {
            await axios.post(
                "/add-interest",
                { interest: newInterest },
                { withCredentials: true }
            );

            setNewInterest("");
            setShowInterestModal(false);
            setError(""); // clear error on success
            fetchInterestData();

        } catch (error: any) {

            if (error.response?.status === 429) {
                setError("Too many requests. Please wait a moment before trying again.");
            } else {
                setError(error.response?.data?.message || "Something went wrong");
            }
        }
    };
    const deleteInterest = async (id: number) => {
        try {
            await axios.delete(`/delete-interest/${id}`, {
                withCredentials: true,
            });

            setError(""); // clear error on success
            fetchInterestData();

        } catch (error: any) {

            if (error.response?.status === 429) {
                setError("Too many requests. Please wait a moment before trying again.");
            } else {
                setError("Delete failed. Try again.");
            }
        }
    };

    const addBio = async () => { if (!newBio.trim()) return; try { await axios.post("/add-bio", { bio: newBio }, { withCredentials: true }); setNewBio(""); setShowArtistModal(false); fetchBioData(); } catch (error) { console.error("Error adding bio:", error); } };

    const updateBio = async () => {
        if (!newBio.trim()) return;

        try {
            await axios.put(
                "/update-bio",
                { bio: newBio },
                { withCredentials: true }
            );

            setNewBio("");
            setShowArtistModal(false);
            setError("");
            fetchBioData();

        } catch (error: any) {

            if (error.response?.status === 429) {
                setError("Too many requests. Please wait a moment before trying again.");
            } else {
                setError(error.response?.data?.message || "Error updating bio");
            }
        }
    };

    const updateProfilePicture = async (file: File) => {
        const formData = new FormData();
        formData.append("image", file);

        await axios.post("/storeImage", formData, {
            withCredentials: true,
        });

        fetchProfileData();
    };

    return (
        <div className="h-full bg-gray-100 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white/60 backdrop-blur-xl border border-gray-300 rounded-3xl p-6 space-y-6">

                {/* HEADER */}
                <div className="flex flex-col items-center text-center space-y-3">

                    {!profile ? (
                        <p className="text-gray-500 text-sm">No profile data yet.</p>
                    ) : (
                        <div className="relative group">

                            <img
                                src={`/images/pictures/${profile.image}`}
                                alt="profile"
                                className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
                            />

                            <button
                                onClick={handlePhotoClick}
                                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 text-white text-xs rounded-full flex items-center justify-center transition"
                            >
                                Change
                            </button>

                            <h2 className="text-xl font-semibold text-gray-900 mt-2">
                                {profile.username}
                            </h2>
                        </div>
                    )}

                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) updateProfilePicture(file);
                        }}
                    />
                </div>

                {/* INFO */}
                <div className="space-y-4">

                    {/* INTEREST */}
                    <div className="bg-white/70 p-4 rounded-2xl border border-gray-300 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="font-medium text-gray-800">Interests</h3>
                            <button
                                onClick={() => setShowInterestModal(true)}
                                className="text-xs bg-indigo-500 text-white px-3 py-1 rounded-full hover:bg-indigo-600"
                            >
                                + Add
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {interest.length === 0 && (
                                <p className="text-gray-500 text-sm">No interests added yet.</p>
                            )}

                            {interest.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-1 text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full"
                                >
                                    <span>{item.interest}</span>
                                    <button
                                        onClick={() => deleteInterest(item.id)}
                                        className="ml-1 text-indigo-500 hover:text-red-500 font-bold"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* BIO */}
                    <div className="bg-white/70 p-4 rounded-2xl border border-gray-300 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="font-medium text-gray-800">Bio</h3>
                            <button
                                onClick={() => {
                                    setShowArtistModal(true);
                                    if (isEditingBio) {
                                        setNewBio(bio[0].bio);
                                    }
                                }}
                                className="text-xs bg-indigo-500 text-white px-3 py-1 rounded-full hover:bg-indigo-600"
                            >
                                {isEditingBio ? "Edit" : "+ Add"}
                            </button>
                        </div>

                        <div>
                            {bio.length === 0 ? (
                                <p className="text-gray-500 text-sm">No bio added yet.</p>
                            ) : (
                                <p className="text-sm text-gray-700">{bio[0].bio}</p>
                            )}
                        </div>
                    </div>

                </div>
            </div>

            {/* MODAL */}
            {(showInterestModal || showArtistModal) && (
                <div className="fixed inset-0 backdrop-blur-md bg-black/20 flex items-center justify-center z-50">
                  
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();

                            if (showInterestModal) {
                                addInterest();
                            } else {
                                isEditingBio ? updateBio() : addBio();
                            }
                        }}
                        className="bg-white w-340px p-6 rounded-2xl shadow-2xl space-y-4"
                    >  {error && (
                        <div className="mb-3 bg-red-100 text-red-700 px-4 py-2 rounded-lg text-sm   text-center">
                            {error}
                        </div>
                    )}
                        <h3 className="text-lg font-semibold text-gray-800">

                            {showInterestModal
                                ? "Add Interest"
                                : isEditingBio
                                    ? "Edit Bio"
                                    : "Add Bio"}
                        </h3>

                        <input
                            type="text"
                            placeholder="Type here..."
                            value={showInterestModal ? newInterest : newBio}
                            onChange={(e) =>
                                showInterestModal
                                    ? setNewInterest(e.target.value)
                                    : setNewBio(e.target.value)
                            }
                            className="w-full border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                        />

                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                type="submit"
                                className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
                            >
                                {showInterestModal
                                    ? "Add"
                                    : isEditingBio
                                        ? "Update"
                                        : "Add"}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowInterestModal(false);
                                    setShowArtistModal(false);
                                }}
                                className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}