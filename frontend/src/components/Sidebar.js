import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [collapsed, setCollapsed] = useState(false);

  const loadSessions = async () => {
    const res = await fetch("http://localhost:4000/api/sessions");
    const data = await res.json();
    setSessions(data.sessions);
  };

  useEffect(() => {
    loadSessions();
  }, []);

  return (
    <div
      className={`${
        collapsed ? "w-14" : "w-64"
      } bg-gray-200 dark:bg-gray-800 h-full p-3 transition-all`}
    >
      <button
        className="mb-4"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? "➡" : "⬅"}
      </button>

      <button
        onClick={() => navigate("/")}
        className="w-full mb-4 bg-green-600 text-white p-2 rounded"
      >
        New Chat
      </button>

      <div>
        <p className="font-bold mb-2">Sessions</p>
        {sessions.map((s) => (
          <div
            key={s.id}
            onClick={() => navigate(`/chat/${s.id}`)}
            className="cursor-pointer p-2 hover:bg-gray-300 dark:hover:bg-gray-700 rounded"
          >
            {s.title}
          </div>
        ))}
      </div>
    </div>
  );
}
