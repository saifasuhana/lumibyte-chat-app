import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const startNewChat = async () => {
    const res = await fetch("http://localhost:4000/api/new-chat");
    const data = await res.json();
    navigate(`/chat/${data.sessionId}`);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <button
        onClick={startNewChat}
        className="px-5 py-3 bg-blue-600 text-white rounded-md shadow-lg hover:bg-blue-700"
      >
        Start New Chat
      </button>
    </div>
  );
}
