import WebSocket, { WebSocketServer } from "ws";
import clipboard from "clipboardy";

const wss = new WebSocketServer({ port: 4000 });

console.log("Clipboard sync server running on port 4000");

wss.on("connection", ws => {
  console.log("Client connected");

  let lastClipboard = clipboard.readSync();

  setInterval(() => {
    const current = clipboard.readSync();

    if (current !== lastClipboard) {
      lastClipboard = current;
      ws.send(current);
    }
  }, 500);

  ws.on("message", data => {
    clipboard.writeSync(data.toString());
    lastClipboard = data.toString();
  });
});
