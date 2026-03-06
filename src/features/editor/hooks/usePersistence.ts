// hooks/usePersistence.ts
import { useEffect } from "react";
import { IndexeddbPersistence } from "y-indexeddb";
import * as Y from "yjs";

export const usePersistence = (docId: string, ydoc: Y.Doc) => {
  useEffect(() => {
    const persistence = new IndexeddbPersistence(docId, ydoc);

    persistence.on("synced", () => {
      console.log("📦 Offline content loaded");
    });

    return () => {
      persistence.destroy();
    };
  }, [docId, ydoc]);
};
