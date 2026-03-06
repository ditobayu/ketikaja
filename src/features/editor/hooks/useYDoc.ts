import * as Y from "yjs";
import { useEffect, useState } from "react";

export const useYDoc = () => {
  const [ydoc] = useState(() => new Y.Doc());

  useEffect(() => {
    return () => {
      ydoc.destroy();
    };
  }, [ydoc]);

  return ydoc;
};
