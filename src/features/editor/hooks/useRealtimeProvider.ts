import { useEffect, useRef } from "react";
import { WebsocketProvider } from "y-websocket";
import * as Y from "yjs";

// ⛔ JANGAN taruh path di sini
// const WS_SERVER = "wss://api-ketikaja.mrz.my.id";
const WS_SERVER = "wss://ketikaja2.devarena.workers.dev";

// ✅ SELURUH PATH JADI "ROOM"
// const GLOBAL_ROOM = "documents/live";
const GLOBAL_ROOM = "editor/123";

export const useRealtimeProvider = (ydoc: Y.Doc) => {
  const providerRef = useRef<WebsocketProvider | null>(null);
  // ...existing code...

  useEffect(() => {
    if (providerRef.current) return;

    const provider = new WebsocketProvider(WS_SERVER, GLOBAL_ROOM, ydoc, {
      connect: true,
    });

    provider.on("status", (event: { status: string }) => {
      console.log("status:", event.status);
    });
    providerRef.current = provider;

    return () => {
      provider.destroy();
      providerRef.current = null;
    };
  }, [ydoc]);
};
