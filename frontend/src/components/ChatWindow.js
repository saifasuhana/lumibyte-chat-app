import { useState } from "react";
import ChatInput from "./ChatInput";
import TableResponse from "./TableResponse";

export default function ChatWindow({ sessionId, sessionData }) {
  const [messages, setMessages] = useState(sessionData?.messages || []);

  const sendMessage = async (question) =>
  {
    const res = await fetch(`http://localhost:4000/api/chat/${sessionId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    const data = await res.json();

    setMessages(prev => [
      ...prev,
      { role: "user", text: question },
      { role: "assistant", text: data.answer.text, table: data.answer.table }
    ]);
  };

  return (
    <div className="flex flex-col h-full p-4 overflow-y-auto">
      {messages.map((msg, i) => (
        <div key={i} className="mb-4">
          <p className={`${msg.role === "user" ? "font-bold" : ""}`}>
            {msg.text}
          </p>
          {msg.table && <TableResponse table={msg.table} />}
        </div>
      ))}

      <ChatInput onSend={sendMessage} />
    </div>
  );
}
