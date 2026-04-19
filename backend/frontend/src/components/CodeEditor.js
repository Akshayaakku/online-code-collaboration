import React, { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { socket } from "../socket";

const CodeEditor = ({ roomId }) => {
  const [code, setCode] = useState("");

  useEffect(() => {
    // 🔥 Join room
    socket.emit("joinRoom", roomId);

    socket.on("codeUpdate", (newCode) => {
      setCode(newCode);
    });

    return () => socket.off("codeUpdate");
  }, [roomId]);

  const handleChange = (value) => {
    if (value === undefined) return; // ✅ safety check
    setCode(value);
    socket.emit("codeChange", { roomId, code: value });
  };

  return (
    <Editor
      height="100%"
      defaultLanguage="javascript"
      theme="vs-dark"
      value={code}
      onChange={handleChange}
    />
  );
};

export default CodeEditor;