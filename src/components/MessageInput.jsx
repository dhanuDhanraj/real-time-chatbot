import { useState } from "react";
import { IoSend } from "react-icons/io5";

export default function MessageInput({ onSend }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 p-3 bg-white/10 backdrop-blur-md rounded-b-2xl"
    >
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 bg-transparent outline-none text-white placeholder-gray-300"
      />
      <button type="submit" className="text-pink-400 hover:text-white transition">
        <IoSend size={24} />
      </button>
    </form>
  );
}
