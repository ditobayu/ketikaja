import type { Document } from "../types/document.types";
import { DocumentCard } from "./DocumentCard";

export const DocumentsGrid = ({ documents }: { documents: Document[] }) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {documents.map((doc) => (
        <DocumentCard key={doc.id} doc={doc} />
      ))}
    </div>
  );
};
