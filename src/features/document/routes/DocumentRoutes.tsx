import { Route, Routes } from "react-router-dom"
import { DocumentsPage } from "../pages/DocumentsPage"

export const DocumentRoutes = () => {
  return (
    <Routes>
        <Route path="/document" element={<DocumentsPage/>} />
    </Routes>
  )
}
