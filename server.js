import { createWebSocketServer } from "./src/ws.js";

const PORT = 8080;

console.log("[server] Bootstrapping signaling server");
createWebSocketServer(PORT);
console.log(`[server] Signaling server running on ws://localhost:${PORT}`);
