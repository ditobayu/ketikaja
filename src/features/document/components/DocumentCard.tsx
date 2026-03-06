import type { Document } from "../types/document.types";
import { Link } from "react-router-dom";

export const DocumentCard = ({ doc }: { doc: Document }) => {
  return (
    <Link
      to={`/docs/${doc.id}`}
      className="group block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={doc.previewUrl}
          alt={doc.title}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <h3 className="mb-2 text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
          {doc.title}
        </h3>
        <div className="flex items-center text-sm text-gray-500">
          <svg
            className="mr-1 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Last opened {new Date(doc.lastOpened).toLocaleDateString()}
        </div>
      </div>
    </Link>
  );
};
