import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import { LogoutButton } from "../../auth/components/LogoutButton";
import { FileText, Users } from "lucide-react";

export const EditorHeader = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <header className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-indigo-600" />
          <h1 className="text-xl font-bold text-gray-900">KetikAja</h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="h-4 w-4" />
          <span>{user?.username}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-sm text-gray-500">Collaborative Editor</div>
        <LogoutButton />
      </div>
    </header>
  );
};
