// useRealtime.ts
import { WebsocketProvider } from "y-websocket";
import { useEffect } from "react";
import * as Y from "yjs";

export const useRealtime = (ydoc: Y.Doc, docId: string) => {
  useEffect(() => {
    const provider = new WebsocketProvider("ws://localhost:1234", docId, ydoc);

    return () => provider.destroy();
  }, [docId, ydoc]);
};
