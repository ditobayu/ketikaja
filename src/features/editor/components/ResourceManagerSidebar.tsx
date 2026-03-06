import { useRef, useState } from "react";
import {
  Upload,
  FileImage,
  FileText,
  BookOpen,
  File,
  Trash2,
  PlusSquare,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
} from "lucide-react";
import type { Resource } from "../hooks/useResourceManager";

interface Props {
  resources: Resource[];
  addFiles: (files: FileList | File[]) => Promise<void>;
  removeResource: (id: string) => void;
  onInsert: (text: string) => void;
}

function getLatexSnippet(resource: Resource): string {
  switch (resource.type) {
    case "image":
      return `\\includegraphics[width=\\linewidth]{${resource.path}}`;
    case "bibliography":
      return `\\bibliography{${resource.path.replace(/\.bib$/, "")}}`;
    case "latex":
      return `\\input{${resource.path.replace(/\.tex$/, "")}}`;
    default:
      return resource.path;
  }
}

function ResourceIcon({ type }: { type: Resource["type"] }) {
  const cls = "h-4 w-4 shrink-0";
  switch (type) {
    case "image":
      return <FileImage className={`${cls} text-blue-500`} />;
    case "bibliography":
      return <BookOpen className={`${cls} text-amber-500`} />;
    case "latex":
      return <FileText className={`${cls} text-purple-500`} />;
    default:
      return <File className={`${cls} text-gray-400`} />;
  }
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ResourceManagerSidebar({
  resources,
  addFiles,
  removeResource,
  onInsert,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [dragging, setDragging] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await addFiles(e.target.files);
      e.target.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  if (collapsed) {
    return (
      <div className="flex flex-col items-center w-8 shrink-0 bg-gray-50 border-r border-gray-200 py-3 gap-3">
        <button
          onClick={() => setCollapsed(false)}
          title="Expand resource manager"
          className="p-1 rounded hover:bg-gray-200 text-gray-500"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <FolderOpen className="h-4 w-4 text-gray-400" />
      </div>
    );
  }

  return (
    <div
      className="flex flex-col w-56 shrink-0 bg-gray-50 border-r border-gray-200"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-white shrink-0">
        <div className="flex items-center gap-1.5">
          <FolderOpen className="h-4 w-4 text-indigo-500" />
          <span className="text-xs font-semibold text-gray-700 tracking-wide uppercase">
            Resources
          </span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          title="Collapse"
          className="p-0.5 rounded hover:bg-gray-100 text-gray-400"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Upload area */}
      <div className="px-3 py-2 shrink-0">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-1.5 w-full py-1.5 rounded-md border border-dashed border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-medium transition-colors"
        >
          <Upload className="h-3.5 w-3.5" />
          Upload File
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Drop overlay hint */}
      {dragging && (
        <div className="mx-3 mb-2 flex items-center justify-center rounded-md border-2 border-dashed border-indigo-400 bg-indigo-50 py-3 text-xs text-indigo-500 shrink-0">
          Drop files here
        </div>
      )}

      {/* Resources list */}
      <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-1">
        {resources.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-10 text-center text-xs text-gray-400">
            <FolderOpen className="h-8 w-8 text-gray-200" />
            <span>No resources yet.</span>
            <span>Upload files to get started.</span>
          </div>
        ) : (
          resources.map((resource) => (
            <div
              key={resource.id}
              className="group flex flex-col gap-0.5 rounded-md px-2 py-1.5 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <ResourceIcon type={resource.type} />
                <span
                  className="flex-1 truncate text-xs text-gray-700 font-medium"
                  title={resource.name}
                >
                  {resource.name}
                </span>
              </div>
              <div className="flex items-center justify-between pl-5">
                <span className="text-[10px] text-gray-400">
                  {formatSize(resource.size)}
                </span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onInsert(getLatexSnippet(resource))}
                    title="Insert into editor"
                    className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-medium"
                  >
                    <PlusSquare className="h-3 w-3" />
                    Insert
                  </button>
                  <button
                    onClick={() => removeResource(resource.id)}
                    title="Remove"
                    className="p-0.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
