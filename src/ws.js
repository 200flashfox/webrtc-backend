import WebSocket, { WebSocketServer } from "ws";
import { handleSignalingMessage } from "./signaling.js";
import { addClientToRoom, removeClientFromRoom } from "./rooms.js";

export function createWebSocketServer(port) {
  const wss = new WebSocketServer({ port });
  console.log(`[ws] WebSocket server listening on port ${port}`);

  wss.on("connection", (ws) => {
    console.log("[ws] Client connected");

    ws.on("message", (message) => {
      console.log("[ws] Raw message received:", message.toString());
      const data = JSON.parse(message);
      console.log("[ws] Parsed message type:", data.type);

      // Step 1: Join room
      if (data.type === "join") {
        ws.roomId = data.roomId;
        addClientToRoom(data.roomId, ws);
        console.log(`[ws] Client joined room ${data.roomId}`);
        return;
      }

      // Step 2: Handle offer/answer/ice routing
      console.log("[ws] Forwarding signaling payload to peers");
      handleSignalingMessage(ws, data);
    });

    ws.on("close", () => {
      console.log("[ws] Client disconnected");

      if (ws.roomId) {
        console.log(`[ws] Removing client from room ${ws.roomId}`);
        removeClientFromRoom(ws.roomId, ws);
      }
    });

    ws.on("error", (err) => {
      console.error("[ws] Socket error", err);
    });
  });

  return wss;
}
