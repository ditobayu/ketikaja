// hooks/useEditorInstance.ts
import { useEditor } from "@tiptap/react";
import * as Y from "yjs";
import { getEditorExtensions } from "../utils/editorExtensions";

type OnUpdateFn = (props: { editor: ReturnType<typeof useEditor> }) => void;

export const useEditorInstance = (ydoc: Y.Doc, onUpdate?: OnUpdateFn) => {
  return useEditor({
    extensions: getEditorExtensions(ydoc),
    onUpdate,
  });
};
