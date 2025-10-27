import { useState } from "react";
import { FaRegSmile, FaPaperPlane } from "react-icons/fa";

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey there 👋, I'm ChatBot!", sender: "other" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage = { id: Date.now(), text: input, sender: "me" };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    // Fake bot reply
    setTimeout(() => {
      const replies = [
        "That's cool 😄",
        "Tell me more!",
        "Interesting... 🤔",
        "Haha, really? 😂",
        "Nice chatting with you 💬",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text: reply, sender: "other" },
      ]);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      {/* Centered Chat Container */}
      <div className="w-[90%] sm:w-[400px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl flex flex-col p-5">
        {/* Header */}
        <div className="text-center text-white text-xl font-bold mb-4 tracking-wide">
          💬 AI ChatBot
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 p-3 h-[55vh] rounded-2xl border border-white/10 bg-white/5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl text-sm max-w-[75%] ${
                  msg.sender === "me"
                    ? "bg-pink-600 text-white rounded-br-none"
                    : "bg-purple-600/90 text-white rounded-bl-none"
                } animate-fadeIn`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Field */}
        <div className="mt-4 flex items-center bg-white/10 rounded-full px-3 py-2">
          <button className="text-yellow-400 hover:scale-110 transition">
            <FaRegSmile size={20} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent outline-none px-3 text-white placeholder-gray-300"
          />
          <button
            onClick={handleSend}
            className="bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-full transition active:scale-95"
          >
            <FaPaperPlane size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
