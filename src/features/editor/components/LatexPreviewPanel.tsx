import { useEffect, useRef, useCallback } from "react";
import { Loader2, AlertCircle, CheckCircle2, Download } from "lucide-react";
import type { CompileResult } from "../hooks/useLatexCompiler";

interface Props {
  result: CompileResult;
}

export const LatexPreviewPanel = ({ result }: Props) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || result.status !== "success" || !result.html) return;

    const doc = iframe.contentDocument ?? iframe.contentWindow?.document;
    if (!doc) return;
    doc.open();
    doc.write(result.html);
    doc.close();
  }, [result.html, result.status]);

  const handleExportPdf = useCallback(() => {
    iframeRef.current?.contentWindow?.print();
  }, []);

  return (
    <div className="flex flex-col h-full border-l border-gray-200 bg-gray-50">
      {/* Panel header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 bg-white shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Preview</span>
          <StatusBadge result={result} />
        </div>
        <button
          onClick={handleExportPdf}
          disabled={result.status !== "success"}
          className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Export PDF
        </button>
      </div>

      {/* Panel body */}
      <div className="flex-1 overflow-hidden relative">
        {result.status === "idle" && (
          <div className="flex h-full items-center justify-center text-gray-400 text-sm select-none">
            Start typing LaTeX to see the preview
          </div>
        )}

        {result.status === "compiling" && (
          <div className="flex h-full items-center justify-center gap-2 text-gray-500 text-sm select-none">
            <Loader2 className="animate-spin w-4 h-4" />
            Compiling…
          </div>
        )}

        {result.status === "error" && (
          <div className="flex flex-col h-full items-center justify-center gap-3 p-6">
            <AlertCircle className="w-8 h-8 text-red-400" />
            <p className="text-sm text-red-600 text-center whitespace-pre-wrap font-mono max-w-xs">
              {result.error}
            </p>
          </div>
        )}

        {result.status === "success" && (
          <iframe
            ref={iframeRef}
            title="LaTeX Preview"
            sandbox="allow-same-origin allow-scripts allow-modals"
            className="w-full h-full border-none bg-white"
          />
        )}
      </div>
    </div>
  );
};

const StatusBadge = ({ result }: { result: CompileResult }) => {
  if (result.status === "compiling")
    return (
      <span className="flex items-center gap-1 text-xs text-yellow-600">
        <Loader2 className="w-3 h-3 animate-spin" /> compiling
      </span>
    );
  if (result.status === "success")
    return (
      <span className="flex items-center gap-1 text-xs text-green-600">
        <CheckCircle2 className="w-3 h-3" /> OK
      </span>
    );
  if (result.status === "error")
    return (
      <span className="flex items-center gap-1 text-xs text-red-600">
        <AlertCircle className="w-3 h-3" /> error
      </span>
    );
  return null;
};
