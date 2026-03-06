// components/EditorContainer.tsx
import { useState, useCallback } from "react";
import { EditorContent } from "@tiptap/react";
import * as Y from "yjs";
import { useEditorInstance } from "../hooks/useEditorInstance";
import { useLatexCompiler } from "../hooks/useLatexCompiler";
import { useResourceManager } from "../hooks/useResourceManager";
import { LatexPreviewPanel } from "./LatexPreviewPanel";
import { ResourceManagerSidebar } from "./ResourceManagerSidebar";
// import { EditorToolbar } from "./EditorToolbar";

interface Props {
  ydoc: Y.Doc;
}

export const EditorContainer = ({ ydoc }: Props) => {
  const [latexSource, setLatexSource] = useState("");
  const { resources, addFiles, removeResource } = useResourceManager();

  const onUpdate = useCallback(
    ({ editor }: { editor: { getText: () => string } }) => {
      setLatexSource(editor.getText());
    },
    [],
  );

  const editor = useEditorInstance(ydoc, onUpdate);
  const compileResult = useLatexCompiler(latexSource, resources);

  const handleInsert = useCallback(
    (text: string) => {
      if (!editor) return;
      editor.chain().focus().insertContent(text).run();
    },
    [editor],
  );

  if (!editor) return null;

  return (
    <div className="flex h-full">
      {/* Left: Resource Manager Sidebar */}
      <ResourceManagerSidebar
        resources={resources}
        addFiles={addFiles}
        removeResource={removeResource}
        onInsert={handleInsert}
      />

      {/* Center: Editor pane */}
      <div className="flex-1 flex flex-col min-w-0 bg-white border-r border-gray-200">
        {/* Toolbar */}
        {/* <EditorToolbar editor={editor} /> */}

        {/* Editor Content */}
        <div
          className="flex-1 overflow-auto"
          onClick={() => editor.commands.focus()}
        >
          <div className="max-w-3xl mx-auto py-10 px-10">
            <EditorContent
              editor={editor}
              className="prose prose-lg max-w-none min-h-[60vh] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right: LaTeX Preview pane */}
      <div className="w-1/2 shrink-0 flex flex-col">
        <LatexPreviewPanel result={compileResult} />
      </div>
    </div>
  );
};
