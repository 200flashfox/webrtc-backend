import WebSocket, { WebSocketServer } from "ws";
import { handleSignalingMessage } from "./signaling.js";
import { addClientToRoom, removeClientFromRoom } from "./rooms.js";

export function createWebSocketServer(port) {
  const wss = new WebSocketServer({ port });

  wss.on("connection", (ws) => {
    console.log("🔗 Client connected");

    ws.on("message", (message) => {
      const data = JSON.parse(message);

      // Step 1: Join room
      if (data.type === "join") {
        ws.roomId = data.roomId;
        addClientToRoom(data.roomId, ws);
        console.log(`👥 Client joined room: ${data.roomId}`);
        return;
      }

      // Step 2: Handle offer/answer/ice routing
      handleSignalingMessage(ws, data);
    });

    ws.on("close", () => {
      console.log("❌ Client disconnected");

      if (ws.roomId) {
        removeClientFromRoom(ws.roomId, ws);
      }
    });
  });

  return wss;
}
