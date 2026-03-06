// utils/editorExtensions.ts
import StarterKit from "@tiptap/starter-kit";
import Collaboration from "@tiptap/extension-collaboration";
import * as Y from "yjs";

export const getEditorExtensions = (ydoc: Y.Doc) => [
  StarterKit,
  Collaboration.configure({
    document: ydoc,
  }),
];
