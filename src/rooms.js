const rooms = {}; 
// rooms = { roomId: [ws1, ws2, ws3...] }

export function addClientToRoom(roomId, ws) {
  if (!rooms[roomId]) {
    console.log(`[rooms] Creating new room ${roomId}`);
    rooms[roomId] = [];
  }

  rooms[roomId].push(ws);
  console.log(`[rooms] Room ${roomId} size is now ${rooms[roomId].length}`);
}

export function removeClientFromRoom(roomId, ws) {
  if (!rooms[roomId]) {
    console.warn(`[rooms] Attempted to remove client from missing room ${roomId}`);
    return;
  }

  rooms[roomId] = rooms[roomId].filter((c) => c !== ws);
  console.log(`[rooms] Room ${roomId} size after removal: ${rooms[roomId].length}`);

  if (rooms[roomId].length === 0) {
    console.log(`[rooms] Deleting empty room ${roomId}`);
    delete rooms[roomId];
  }
}

export function getClientsInRoom(roomId) {
  const list = rooms[roomId] || [];
  console.log(`[rooms] Fetching clients for room ${roomId}, count ${list.length}`);
  return list;
}
