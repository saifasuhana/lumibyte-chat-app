import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ThemeToggle from "../components/ThemeToggle";

export default function ChatPage() {
  const { sessionId } = useParams();
  const [sessionData, setSessionData] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/api/session/${sessionId}`)
      .then((res) => res.json())
      .then((data) => setSessionData(data.session));
  }, [sessionId]);

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <div className="p-3 border-b dark:border-gray-700 flex justify-end">
          <ThemeToggle />
        </div>
        <ChatWindow sessionId={sessionId} sessionData={sessionData} />
      </div>
    </div>
  );
}
