import { useEffect, useRef } from "react";
import { WebsocketProvider } from "y-websocket";
import * as Y from "yjs";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";

// ⛔ JANGAN taruh path di sini
const WS_SERVER = "wss://api-ketikaja.mrz.my.id";

// ✅ SELURUH PATH JADI "ROOM"
const GLOBAL_ROOM = "documents/live";

export const useRealtimeProvider = (ydoc: Y.Doc) => {
  const providerRef = useRef<WebsocketProvider | null>(null);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (providerRef.current) return;

    const provider = new WebsocketProvider(WS_SERVER, GLOBAL_ROOM, ydoc, {
      connect: true,
    });

    providerRef.current = provider;

    // presence (optional)
    if (user) {
      provider.awareness.setLocalState({
        name: user.username,
        color: "#4f46e5",
      });
    }

    return () => {
      provider.destroy();
      providerRef.current = null;
    };
  }, [ydoc, user]);
};
