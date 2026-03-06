import { Route, Routes } from "react-router-dom";
import { DocumentsPage } from "../features/document/pages/DocumentsPage";
import { EditorPage } from "../features/editor";
import { AuthGuard } from "../features/auth/components/AuthGuard";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/document" element={<DocumentsPage />} />
      <Route path="/docs/:id" element={<EditorPage />} />
      <Route
        path="/documents"
        element={
          <AuthGuard>
            <DocumentsPage />
          </AuthGuard>
        }
      />
    </Routes>
  );
};
