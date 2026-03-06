// hooks/useEditorInstance.ts
import { useEditor } from "@tiptap/react";
import * as Y from "yjs";
import { getEditorExtensions } from "../utils/editorExtensions";

export const useEditorInstance = (ydoc: Y.Doc) => {
  return useEditor({
    extensions: getEditorExtensions(ydoc),
  });
};
