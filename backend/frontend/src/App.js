import { useState } from "react";
import CodeEditor from "./components/CodeEditor";
import Chat from "./components/Chat";
import { v4 as uuid } from "uuid";

function App() {
  const [roomId, setRoomId] = useState("");
  const [joined, setJoined] = useState(false);

  const createRoom = () => {
    const id = uuid();
    setRoomId(id);
  };

  const joinRoom = () => {
    if (!roomId.trim()) return;
    setJoined(true);
  };

  return (
    <div>
      {!joined ? (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
          <h2>Online Code Collaboration</h2>

          <input
            placeholder="Enter Room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            style={{ padding: "10px", width: "250px" }}
          />

          <br /><br />

          <button onClick={joinRoom} style={{ padding: "10px" }}>
            Join Room
          </button>

          <br /><br />

          <button onClick={createRoom} style={{ padding: "10px" }}>
            Create New Room
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", height: "100vh" }}>
          <div style={{ width: "75%" }}>
            <CodeEditor roomId={roomId} />
          </div>
          <Chat roomId={roomId} />
        </div>
      )}
    </div>
  );
}

export default App;