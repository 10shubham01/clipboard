import WebSocket from "ws";
import clipboard from "clipboardy";

const ws = new WebSocket("ws://192.168.29.231:4000");

ws.on("open", () => {
  console.log("Connected to clipboard server");

  let lastClipboard = clipboard.readSync();

  setInterval(() => {
    const current = clipboard.readSync();

    if (current !== lastClipboard) {
      lastClipboard = current;
      ws.send(current);
    }
  }, 500);
});

ws.on("message", data => {
  clipboard.writeSync(data.toString());
});
