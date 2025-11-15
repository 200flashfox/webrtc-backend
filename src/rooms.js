const rooms = {}; 
// rooms = { roomId: [ws1, ws2, ws3...] }

export function addClientToRoom(roomId, ws) {
  if (!rooms[roomId]) {
    rooms[roomId] = [];
  }

  rooms[roomId].push(ws);
}

export function removeClientFromRoom(roomId, ws) {
  if (!rooms[roomId]) return;

  rooms[roomId] = rooms[roomId].filter((c) => c !== ws);

  if (rooms[roomId].length === 0) {
    delete rooms[roomId];
  }
}

export function getClientsInRoom(roomId) {
  return rooms[roomId] || [];
}
