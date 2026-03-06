import { useParams } from "react-router-dom";
import { useYDoc } from "../hooks/useYDoc";
import { usePersistence } from "../hooks/usePersistence";
import { useRealtimeProvider } from "../hooks/useRealtimeProvider";
import { EditorContainer } from "./EditorContainer";
import { EditorHeader } from "./EditorHeader";

export const EditorPage = () => {
  const { id } = useParams<{ id?: string }>();
  const ydoc = useYDoc();

  // offline persistence (tetap)
  usePersistence(id ?? "global-doc", ydoc);

  // 🔥 realtime attach
  useRealtimeProvider(ydoc);

  if (!id) {
    return <div>Document not found</div>;
  }

  return (
    <div className="flex h-screen flex-col">
      <EditorHeader />

      <div className="flex-1 overflow-hidden">
        <EditorContainer ydoc={ydoc} />
      </div>
    </div>
  );
};
