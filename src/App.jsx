import { io } from "socket.io-client";
import "./App.css";
import { useEffect, useRef, useState } from "react";
import { Send } from "react-icons/fa";

const socket = io("http://localhost:3001");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = () => {
    if (message.trim() !== "") {
      socket.emit("send_message", message);
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm px-4 sm:px-6 py-4 sm:py-5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
            Chat
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Connected & Ready
          </p>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 max-w-4xl mx-auto w-full">
        <div className="space-y-3 sm:space-y-4">
          {chat.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
              <div className="text-4xl mb-3">💬</div>
              <p className="text-sm sm:text-base">No messages yet. Start the conversation!</p>
            </div>
          ) : (
            chat.map((msg, index) => (
              <div
                key={index}
                className="animate-fadeIn flex justify-end"
              >
                <div className="bg-blue-600 text-white rounded-lg rounded-tr-none px-4 py-2.5 sm:px-5 sm:py-3 max-w-xs sm:max-w-sm break-words shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-sm sm:text-base leading-relaxed">{msg}</p>
                  <p className="text-xs mt-1.5 opacity-70">
                    {new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 shadow-lg px-4 sm:px-6 py-4 sm:py-5">
        <div className="max-w-4xl mx-auto flex gap-2 sm:gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 bg-slate-100 border border-slate-200 rounded-lg px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all placeholder-slate-400"
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors shadow-sm hover:shadow-md"
          >
            <Send size={18} className="hidden sm:inline" />
            <span className="text-sm sm:text-base">Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
