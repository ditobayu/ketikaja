import * as Y from "yjs";

export const createRealtimeProvider = (ydoc: Y.Doc, token?: string) => {
  const ws = new WebSocket(
    // "wss://api-ketikaja.mrz.my.id/documents/live",
    "wss://ketikaja2.devarena.workers.dev/editor/123",
    token ? ["Bearer", token] : undefined,
  );

  ws.binaryType = "arraybuffer";

  ws.onopen = () => {
    // kirim full state awal
    const update = Y.encodeStateAsUpdate(ydoc);
    ws.send(update);
  };

  ws.onmessage = (event) => {
    const update = new Uint8Array(event.data);
    Y.applyUpdate(ydoc, update);
  };

  // kirim update setiap ada perubahan
  ydoc.on("update", (update: Uint8Array) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(update);
    }
  });

  return () => {
    ws.close();
  };
};
