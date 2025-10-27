import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/chat");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-lg text-center w-80">
        <h1 className="text-3xl font-bold text-white mb-6">Chatify 💬</h1>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-2 mb-4 rounded-lg outline-none bg-white/70 placeholder-gray-600"
            required
          />
          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-semibold rounded-lg hover:scale-105 transition-transform"
          >
            Join Chat
          </button>
        </form>
      </div>
    </div>
  );
}
