import { useRef, useEffect } from "react";
import * as Y from "yjs";

export const useYDoc = () => {
  const ref = useRef<Y.Doc>();

  if (!ref.current) {
    ref.current = new Y.Doc();
  }

  useEffect(() => {
    return () => {
      ref.current?.destroy();
    };
  }, []);

  return ref.current;
};
