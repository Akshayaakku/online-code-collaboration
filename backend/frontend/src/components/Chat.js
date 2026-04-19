import React, { useEffect, useState } from "react";
import { socket } from "../socket";

const Chat = ({ roomId }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // 🔥 JOIN ROOM (this was missing)
    socket.emit("joinRoom", roomId);

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, [roomId]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    socket.emit("sendMessage", { roomId, message });
    setMessage("");
  };

  return (
    <div style={{ width: "100%" }}>
      <h3 style={{ color: "#61dafb" }}>💬 Chat</h3>

      <div
        style={{
          height: "70vh",
          overflowY: "auto",
          background: "#1e1e1e",
          padding: "10px",
          borderRadius: "5px",
        }}
      >
        {messages.map((m, i) => (
          <p
            key={i}
            style={{
              background: "#333",
              padding: "5px",
              borderRadius: "5px",
              color: "white",
            }}
          >
            {m}
          </p>
        ))}
      </div>

      <div style={{ marginTop: "10px" }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            width: "70%",
            padding: "8px",
            borderRadius: "5px",
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            padding: "8px",
            marginLeft: "5px",
            background: "#61dafb",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;