import { FileText } from "lucide-react";

export const EditorHeader = () => {
  return (
    <header className="flex items-center justify-between bg-white border-b border-gray-200 px-6 h-12 shrink-0">
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5 text-indigo-600" />
        <span className="font-semibold text-gray-900">KetikAja</span>
      </div>
      <span className="text-sm text-gray-400">Collaborative Editor</span>
    </header>
  );
};
