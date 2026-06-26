import { useEffect, useState } from "react";
import axios from "axios";

export default function Messages() {
    const [users, setUsers] = useState<any[]>([]);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [message, setMessage] = useState("");
    const [authUserId, setAuthUserId] = useState<number | null>(null);

    useEffect(() => {
        axios.get("/profileData", { withCredentials: true })
            .then(res => setAuthUserId(res.data.profile.id));
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await axios.get("/get-swipe-right-users", {
                withCredentials: true
            });
            setUsers(res.data.users);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchMessages = async (userId: number) => {
        try {
            const res = await axios.get(`/messages/${userId}`, {
                withCredentials: true
            });
            setMessages(res.data.messages);
        } catch (err) {
            console.error(err);
        }
    };

    const sendMessage = async () => {
        if (!selectedUser || !message.trim()) return;

        try {
            await axios.post(
                "/messages/send",
                {
                    receiver: selectedUser.id,
                    message: message
                },
                { withCredentials: true }
            );

            setMessage("");
            fetchMessages(selectedUser.id);

        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="h-screen bg-slate-100 p-2 md:p-4">
            <div className="h-full flex flex-col md:flex-row gap-3">

                {/* USERS SIDEBAR */}
                <div
                    className={`bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col
                    ${selectedUser ? "hidden md:flex md:w-[320px]" : "w-full md:w-[320px]"}`}
                >
                    <div className="p-4 md:p-5 border-b border-gray-100">
                        <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                            Messages
                        </h1>
                        <p className="text-xs md:text-sm text-gray-500 mt-1">
                            Your conversations
                        </p>
                    </div>

                    <div className="flex-1 overflow-y-auto p-2 md:p-3">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                onClick={() => {
                                    setSelectedUser(user);
                                    fetchMessages(user.id);
                                }}
                                className={`flex items-center gap-3 p-3 mb-2 rounded-2xl cursor-pointer
                                ${
                                    selectedUser?.id === user.id
                                        ? "bg-indigo-50 border border-indigo-200"
                                        : "hover:bg-gray-50"
                                }`}
                            >
                                <img
                                    src={`/images/pictures/${user.image}`}
                                    className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
                                />
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-slate-800 truncate text-sm md:text-base">
                                        {user.username}
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        Tap to chat
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CHAT PANEL */}
                <div
                    className={`flex-1 bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col
                    ${!selectedUser ? "hidden md:flex" : "flex"}`}
                >

                    {/* HEADER */}
                    <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-100 flex items-center justify-between">

                        <div className="flex items-center gap-3">
                            {selectedUser && (
                                <button
                                    className="md:hidden text-gray-600 text-xl"
                                    onClick={() => {
                                        setSelectedUser(null);
                                        setMessages([]);
                                        setMessage("");
                                    }}
                                >
                                    ←
                                </button>
                            )}

                            {selectedUser ? (
                                <>
                                    <img
                                        src={`/images/pictures/${selectedUser.image}`}
                                        className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                                    />
                                    <div>
                                        <h2 className="font-bold text-slate-800 text-sm md:text-lg">
                                            {selectedUser.username}
                                        </h2>
                                        <p className="text-xs md:text-sm text-gray-500">
                                            Active chat
                                        </p>
                                    </div>
                                </>
                            ) : (
                                <div>
                                    <h2 className="font-bold text-slate-800">
                                        Messages
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Select a user
                                    </p>
                                </div>
                            )}
                        </div>

                        {selectedUser && (
                            <button
                                onClick={() => {
                                    setSelectedUser(null);
                                    setMessages([]);
                                    setMessage("");
                                }}
                                className="px-3 py-1 text-sm bg-red-50 text-red-600 hover:text-red-400 rounded-xl"
                            >
                                x
                            </button>
                        )}

                    </div>

                    {/* MESSAGES */}
                    <div className="flex-1 overflow-y-auto bg-slate-50 p-3 md:p-6 flex flex-col">

                        {!selectedUser && (
                            <div className="flex flex-1 items-center justify-center text-gray-400 text-sm md:text-base">
                                Select a user
                            </div>
                        )}

                        {selectedUser && messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`max-w-[85%] md:max-w-[70%] px-4 md:px-5 py-2 md:py-3 mb-2 md:mb-3 break-words whitespace-pre-wrap
                                ${
                                    msg.sender === authUserId
                                        ? "bg-indigo-500 text-white self-end ml-auto rounded-3xl rounded-br-md"
                                        : "bg-pink-500 text-white border self-start rounded-3xl rounded-bl-md"
                                }`}
                            >
                                {msg.message}
                            </div>
                        ))}
                    </div>

                    {/* INPUT */}
                    {selectedUser && (
                        <div className="p-2 md:p-4 border-t border-gray-400 bg-white">
                            <div className="flex items-center gap-2 md:gap-3">

                                <input
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                    className="flex-1 bg-slate-100 rounded-full px-3 md:px-5 py-2 md:py-3 text-sm md:text-base outline-none"
                                    placeholder="Type message..."
                                />

                                <button
                                    onClick={sendMessage}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base"
                                >
                                    Send
                                </button>

                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}