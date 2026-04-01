import { useEffect, useState } from "react";
import socket from "./services/socket";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("message", (msg) => {
      console.log("Received:", msg);
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("connect");
      socket.off("message");
      socket.disconnect();
    };
  }, []);

  const joinChat = () => {
    if (!username.trim()) return;

    console.log("Joining as:", username);
    socket.emit("join", username);
    setJoined(true);
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    console.log("Sending:", input);
    socket.emit("message", input);
    setInput("");
  };

  // STEP 1: USERNAME SCREEN
  if (!joined) {
    return (
      <div style={{ padding: "20px", color: "white" }}>
        <h1>Enter Username</h1>

        <input
          type="text"
          placeholder="Your name..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={joinChat}>Join Chat</button>
      </div>
    );
  }

  // STEP 2: CHAT SCREEN
  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Real-Time Chat</h1>

      {/* 🔥 IMPORTANT: MESSAGE LIST */}
      <div style={{ marginBottom: "20px" }}>
        {messages.length === 0 && <p>No messages yet</p>}

        {messages.map((msg, index) => (
          <p key={index}>
            <strong>{msg.username}:</strong> {msg.text}
          </p>
        ))}
      </div>

      {/* INPUT */}
      <input
        style={{ padding: "8px", marginRight: "10px" }}
        type="text"
        placeholder="Type message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") sendMessage();
        }}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;