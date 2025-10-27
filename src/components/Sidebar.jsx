import { FaUserCircle } from "react-icons/fa";

export default function Sidebar() {
  const users = ["Dhanraj", "Aditi", "Rahul", "Priya"];

  return (
    <div className="w-1/4 bg-white/10 backdrop-blur-lg p-6 flex flex-col justify-between border-r border-gray-600">
      <div>
        <h2 className="text-2xl font-bold mb-6 text-indigo-300">ChatZone 💬</h2>
        <div className="space-y-3">
          {users.map((user) => (
            <div
              key={user}
              className="flex items-center gap-3 bg-white/10 hover:bg-indigo-600 hover:text-white transition p-3 rounded-lg cursor-pointer"
            >
              <FaUserCircle size={28} />
              <span className="text-lg">{user}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-600 pt-4 text-sm text-gray-300">
        <p>Logged in as <span className="text-indigo-400">You</span></p>
      </div>
    </div>
  );
}
