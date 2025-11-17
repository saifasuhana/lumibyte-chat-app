import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex mt-auto gap-2 p-3 border-t dark:border-gray-700">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 p-2 border rounded dark:bg-gray-800 dark:border-gray-600"
        placeholder="Ask something..."
      />

      <button
        onClick={send}
        className="px-4 bg-blue-600 text-white rounded"
      >
        Send
      </button>
    </div>
  );
}
