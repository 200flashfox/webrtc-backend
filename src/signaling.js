import WebSocket from "ws";
import { getClientsInRoom } from "./rooms.js";

export function handleSignalingMessage(senderWs, data) {
  const roomId = senderWs.roomId;
  if (!roomId) {
    console.warn("[signaling] Sender missing room id, ignoring message");
    return;
  }

  console.log(`[signaling] Broadcasting ${data.type} in room ${roomId}`);
  const clients = getClientsInRoom(roomId);

  clients.forEach((client) => {
    if (client !== senderWs && client.readyState === WebSocket.OPEN) {
      console.log("[signaling] Relaying message to peer");
      client.send(JSON.stringify(data));
    }
  });
}
