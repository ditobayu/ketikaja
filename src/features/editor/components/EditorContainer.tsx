// components/EditorContainer.tsx
import { EditorContent } from "@tiptap/react";
import * as Y from "yjs";
import { useEditorInstance } from "../hooks/useEditorInstance";
import { EditorToolbar } from "./EditorToolbar";

interface Props {
  ydoc: Y.Doc;
}

export const EditorContainer = ({ ydoc }: Props) => {
  const editor = useEditorInstance(ydoc);

  if (!editor) return null;

  return (
    <div className="flex h-full bg-gray-50">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <EditorToolbar editor={editor} />

        {/* Editor Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto py-8 px-6">
            <div
              className="bg-white shadow-lg rounded-xl border border-gray-200 overflow-hidden"
              onClick={() => editor.commands.focus()}
            >
              <EditorContent
                editor={editor}
                className="prose prose-lg max-w-none p-8 min-h-[60vh] focus:outline-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-em:text-gray-600"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
