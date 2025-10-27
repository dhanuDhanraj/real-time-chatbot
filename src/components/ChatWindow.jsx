export default function ChatWindow({ messages }) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`px-4 py-2 rounded-2xl max-w-xs ${
              msg.sender === "user"
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                : "bg-white/30 text-white"
            }`}
          >
            {msg.text}
          </div>
        </div>
      ))}
    </div>
  );
}
