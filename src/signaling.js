import { getClientsInRoom } from "./rooms.js";

export function handleSignalingMessage(senderWs, data) {
  const roomId = senderWs.roomId;
  if (!roomId) return;

  const clients = getClientsInRoom(roomId);

  clients.forEach((client) => {
    if (client !== senderWs && client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
}
