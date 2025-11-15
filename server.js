import { createWebSocketServer } from "./src/ws.js";

const PORT = 8080;

createWebSocketServer(PORT);

console.log(`🚀 Signaling server running on ws://localhost:${PORT}`);
